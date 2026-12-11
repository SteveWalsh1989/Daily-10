const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const { createRequire } = require('node:module')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const root = process.cwd()
const requirePractice = createRequire(path.join(root, 'examples/qa-quality-bot/package.json'))
const { chromium } = requirePractice('playwright')
const MarkdownIt = require('markdown-it')
const md = new MarkdownIt()
const fixture = path.join(root, 'examples/designer-studio-booking')
const evidence = path.join(fixture, 'evidence')
const output = path.join(root, 'public/screenshots/product-designer')
const url = pathToFileURL(path.join(fixture, 'index.html')).href
const dimensions = {}

const styles = `
:root { color-scheme: light; font-family: system-ui, sans-serif; color: #242331; }
* { box-sizing: border-box; }
body { margin: 0; background: #e8e4f2; }
.sheet { background: #fbf9f2; padding: 27px 34px 25px; width: 100%; }
header { display: flex; justify-content: space-between; align-items: center; gap: 14px; padding: 0 0 11px; border-bottom: 1px solid #d7d1df; }
.brand { display: flex; align-items: center; gap: 8px; color: #292348; font-size: 15px; font-weight: 780; letter-spacing: -.03em; }
.mark { width: 16px; height: 16px; display: inline-block; background: conic-gradient(#7968bd 0 25%, #5341a3 25% 50%, #a898d0 50% 75%, #6551b3 75%); transform: rotate(-9deg); border-radius: 4px; }
.kind { color: #563e83; font-size: 11px; font-weight: 750; letter-spacing: .11em; text-transform: uppercase; }
h1 { font-family: Georgia, serif; font-size: 37px; font-weight: 500; letter-spacing: -.035em; margin: 15px 0 13px; }
p, li { font-size: 15.5px; line-height: 1.48; margin: 9px 0; }
strong { color: #302459; }
p:last-child { padding: 10px 12px; background: #f0ecf9; border-radius: 6px; margin-bottom: 0; }
table { border-collapse: separate; border-spacing: 0; width: 100%; border: 1px solid #d7d1df; border-radius: 8px; overflow: hidden; background: #fffdfa; }
th, td { padding: 8px 10px; text-align: left; vertical-align: top; font-size: 14px; line-height: 1.33; }
tr + tr > td, tbody > tr:first-child > td { border-top: 1px solid #e8e2eb; }
th { color: #3c3062; background: #eee8f8; font-size: 12.5px; white-space: normal; }
tr:nth-child(even) td { background: #faf7f6; }
td:first-child { color: #382f5d; font-weight: 660; }
td:first-child:nth-last-child(3) { min-width: 92px; }
code { padding: 2px 4px; border-radius: 3px; background: #eeeaf6; font-size: 13px; }
ol { padding-left: 21px; }
ol > li { padding-left: 4px; }
`

async function capture(page, name, scale = 2, locator = null) {
  await page.evaluate(() => document.fonts.ready)
  const opts = { path: path.join(output, name + '.png'), animations: 'disabled' }
  const bytes = locator ? await locator.screenshot(opts) : await page.screenshot(opts)
  const width = bytes.readUInt32BE(16)
  const height = bytes.readUInt32BE(20)
  dimensions[name] = { width, height, displayWidth: Math.min(720, Math.round(width / scale)) }
  process.stdout.write(`${name} ${width} × ${height}\n`)
}

async function shotStates(browser) {
  const page = await browser.newPage({
    viewport: { width: 900, height: 780 },
    deviceScaleFactor: 2,
    colorScheme: 'light',
    reducedMotion: 'reduce',
  })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  const select = (time) => page.locator('input[value="' + time + '"]').check()
  const save = () => page.getByRole('button', { name: 'Save new time' }).click()
  async function render(name) {
    await page.mouse.move(1, 1)
    const bottom = await page
      .locator('main')
      .evaluate((content) => Math.ceil(content.getBoundingClientRect().bottom))
    const bytes = await page.screenshot({
      path: path.join(output, name + '.png'),
      clip: { x: 0, y: 0, width: page.viewportSize().width, height: bottom },
    })
    const width = bytes.readUInt32BE(16)
    const height = bytes.readUInt32BE(20)
    dimensions[name] = { width, height, displayWidth: width > 900 ? 720 : 390 }
    process.stdout.write(`${name} ${width} × ${height}\n`)
  }

  await page.goto(url)
  await captureReady(page)
  assert.equal(await page.locator('#save').isDisabled(), true)
  await render('baseline-start')
  await select('13:00')
  await render('baseline-selection')
  await save()
  assert.match(await page.locator('#status').textContent(), /Please try again later/)
  assert.match(await page.locator('#current-time').textContent(), /10:00/)
  assert.equal(await page.locator('input[value="15:00"]').isVisible(), false)
  assert.equal(await page.evaluate(() => document.activeElement.id), 'leave')
  await render('baseline-conflict')
  await page.getByRole('button', { name: 'Cancel' }).press('Enter')
  assert.match(await page.locator('#status').textContent(), /10:00/)

  async function recoverUsingKeyboard() {
    await page.goto(url + '?version=recovery')
    await captureReady(page)
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Space')
    await page.keyboard.press('ArrowDown')
    assert.equal(await page.evaluate(() => document.activeElement.value), '13:00')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement.id), 'save')
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement.value), '11:00')
    assert.match(await page.locator('#status').textContent(), /10:00 booking is still confirmed/)
  }
  await recoverUsingKeyboard()
  await render('recovery-conflict')
  await page.keyboard.press('ArrowDown')
  assert.equal(await page.evaluate(() => document.activeElement.value), '15:00')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'page-title')
  assert.match(await page.locator('#current-time').textContent(), /15:00/)
  assert.match(await page.locator('#status').textContent(), /New time confirmed/)
  await render('new-time-confirmation')

  await recoverUsingKeyboard()
  await page.getByRole('button', { name: 'Cancel' }).click()
  assert.match(await page.locator('#status').textContent(), /Original time confirmed/)
  assert.match(await page.locator('#current-time').textContent(), /10:00/)
  await render('original-time-confirmation')

  await page.setViewportSize({ width: 390, height: 850 })
  await recoverUsingKeyboard()
  await page.evaluate(() => window.scrollTo(0, 0))
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390)
  await render('recovery-mobile')
  assert.deepEqual(errors, [])
  await page.close()
}

async function captureReady(page) {
  await page.locator('nav [aria-current]').waitFor()
}

async function shotArtifacts(browser) {
  const page = await browser.newPage({
    viewport: { width: 744, height: 720 },
    deviceScaleFactor: 2,
    colorScheme: 'light',
  })
  const sets = [
    ['review-brief', 'Review brief', 'Decision & scope', 'brief.md'],
    ['screen-inventory', 'Screen inventory', 'Evidence · R-01', 'R-01-screen-inventory.md'],
    ['research-excerpts', 'Usability excerpts', 'Evidence · R-02', 'R-02-research-excerpts.md'],
    ['interaction-log', 'Interaction log', 'Evidence · R-03', 'R-03-interaction-log.md'],
    ['recovery-risks', 'Recovery risks', 'Risk review'],
    ['recovery-standard', 'Recovery standard', 'Review rubric'],
    ['working-note', 'Working note', 'Design notebook'],
    ['research-themes', 'Research themes', 'Research synthesis'],
    ['booking-journey', 'Booking journey', 'Journey comparison'],
    ['review-sweep', 'Review sweep', 'Daily review'],
    ['stakeholder-decision', 'Stakeholder decision', 'Decision request'],
    ['weekly-update', 'Weekly update', 'Progress update'],
    ['update-correction', 'Update correction', 'Human review'],
    ['assistant-scope', 'Assistant scope', 'Skill design'],
    ['review-comment', 'Review comment', 'Frame feedback'],
    ['evidence-checker', 'Evidence checker', 'Handoff utility'],
    ['review-handoff', 'Review handoff', 'Teammate guide'],
  ]
  const allExamples = await fs.readFile(path.join(evidence, 'review-examples.md'), 'utf8')
  const examples = new Map(
    allExamples
      .split(/^## /m)
      .slice(1)
      .map((text) => [text.split('\n')[0], text.slice(text.indexOf('\n')).trim()]),
  )
  /* eslint-disable no-await-in-loop -- Reuse one page for sequential document captures. */
  for (const [name, title, kind, file] of sets) {
    const source = file
      ? (await fs.readFile(path.join(evidence, file), 'utf8')).replace(/^#.*\n+/, '')
      : examples.get(title)
    assert.ok(source, title)
    await page.setContent(
      '<!doctype html><meta charset="utf-8"><style>' +
        styles +
        '</style><article class="sheet"><header><span class="brand"><i class="mark"></i> Roomline</span><span class="kind">' +
        kind +
        '</span></header><h1>' +
        title +
        '</h1>' +
        md.render(source) +
        '</article>',
    )
    await capture(page, name, 2, page.locator('article'))
  }
  /* eslint-enable no-await-in-loop */
  const skill = await fs.readFile(path.join(fixture, 'skill', 'SKILL.md'), 'utf8')
  const excerpt = skill.split('---')[1].trim()
  const escaped = excerpt.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  await page.setContent(
    '<!doctype html><meta charset="utf-8"><style>' +
      styles +
      'pre {margin: 12px 0; padding: 14px; border-radius: 6px; background: #eae4f6; color: #242331; overflow-wrap: anywhere; white-space: pre-wrap; line-height: 1.55; font-size: 15px;}</style>' +
      '<article class="sheet"><header><span class="brand"><i class="mark"></i> Roomline</span><span class="kind">Project skill</span></header>' +
      '<h1>Design review skill</h1><p><code>.claude/skills/design-review/SKILL.md</code></p><pre>' +
      escaped +
      '</pre><p><code>/design-review evidence/R-03-interaction-log.md</code></p></article>',
  )
  await capture(page, 'design-review-skill', 2, page.locator('article'))
  await page.close()
}

async function main() {
  if (process.platform !== 'linux' || process.env.GITHUB_ACTIONS !== 'true') {
    throw new Error('Run this capture script in GitHub Actions on hosted Ubuntu.')
  }
  await fs.mkdir(output, { recursive: true })
  const browser = await chromium.launch()
  try {
    await shotStates(browser)
    await shotArtifacts(browser)
    await fs.writeFile(path.join(output, 'dimensions.json'), JSON.stringify(dimensions, null, 2))
  } finally {
    await browser.close()
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
