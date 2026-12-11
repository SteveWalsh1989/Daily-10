/* eslint-disable no-await-in-loop -- Browser navigation, screenshots, and actions share page state. */
const assert = require('node:assert/strict')
const { mkdir, readFile } = require('node:fs/promises')
const { createRequire } = require('node:module')
const { resolve } = require('node:path')

if (process.platform !== 'linux' || process.env.GITHUB_ACTIONS !== 'true') {
  throw new Error('Run the browser checks on a GitHub-hosted Linux runner.')
}

const root = process.cwd()
const requirePractice = createRequire(resolve(root, 'examples/qa-quality-bot/package.json'))
const { chromium, devices } = requirePractice('playwright')
const base = process.env.COURSE_BASE_URL || 'http://127.0.0.1:4173'
const roomlineUrl = process.env.ROOMLINE_URL
const qaDemoUrl = process.env.QA_DEMO_URL
assert(roomlineUrl && qaDemoUrl, 'Set ROOMLINE_URL and QA_DEMO_URL for the practice checks.')
const captures = resolve(process.env.COURSE_BROWSER_ARTIFACTS || 'course-browser-artifacts')
const tracks = [
  {
    persona: 'developer',
    zip: 'developer-task-list',
    lessons: [
      [3, 18],
      [3, 19],
    ],
  },
  {
    persona: 'product-manager',
    zip: 'product-manager-prd',
    lessons: [
      [4, 23],
      [4, 24],
    ],
  },
  {
    persona: 'product-designer',
    zip: 'designer-studio-booking',
    lessons: [
      [4, 23],
      [4, 24],
    ],
  },
  {
    persona: 'qa',
    zip: 'qa-quality-bot',
    lessons: [
      [2, 11],
      [3, 17],
    ],
  },
]
const profiles = [
  ['desktop', { viewport: { width: 1440, height: 960 } }],
  ['mobile', devices['Pixel 7']],
]

async function verifyLesson(page, track, week, day, profile) {
  const name = `${track.persona} day ${day} ${profile}`
  const lessonUrl = `${base}/${track.persona}/week/${week}#day-${day}`
  const response = await page.goto(lessonUrl)
  // Hash-only navigation has no HTTP response.
  if (response) assert(response.ok(), `${name} returned HTTP ${response.status()}`)
  assert.equal(page.url(), lessonUrl, name)
  const lesson = page.locator(`#day-${day}`)
  const article = lesson.locator('article.day-content')
  await article.waitFor({ state: 'visible' })
  assert.equal(
    await lesson.locator('button[aria-expanded]').getAttribute('aria-expanded'),
    'true',
    name,
  )
  assert.equal(await article.locator('[data-error]').count(), 0, name)

  const images = await article.locator('figure[data-screenshot] img').all()
  assert(images.length > 0, `${name} must have a screenshot`)
  for (const image of images) {
    await image.scrollIntoViewIfNeeded()
    const src = await image.getAttribute('src')
    await page.waitForFunction(
      (imageSource) =>
        Array.from(document.images).some(
          (img) => img.getAttribute('src') === imageSource && img.complete && img.naturalWidth > 0,
        ),
      src,
      { timeout: 5000 },
    )
    const size = await image.evaluate((img) => ({
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      width: img.width,
      height: img.height,
      declaredWidth: Number(img.getAttribute('width')),
      declaredHeight: Number(img.getAttribute('height')),
      right: img.getBoundingClientRect().right,
      viewport: document.documentElement.clientWidth,
    }))
    assert.equal(size.naturalWidth, size.declaredWidth, `${name} ${src} width`)
    assert.equal(size.naturalHeight, size.declaredHeight, `${name} ${src} height`)
    assert(
      size.width > 0 && size.height > 0 && size.right <= size.viewport + 1,
      `${name} image overflows`,
    )
  }

  const width = await page.evaluate(() => ({
    layout: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }))
  assert(
    width.layout <= width.viewport + 1,
    `${name} document overflows: ${width.layout}/${width.viewport}`,
  )

  if (day === 0) {
    const href = `/practice/${track.zip}.zip`
    const link = article.locator(`a[href="${href}"]`)
    assert.equal(await link.count(), 1, `${name} has a practice link`)
    await link.scrollIntoViewIfNeeded()
    await page.screenshot({ path: resolve(captures, `${track.persona}-setup-${profile}.png`) })
    if (profile === 'desktop') {
      const [download] = await Promise.all([
        page.waitForEvent('download', { timeout: 10000 }),
        link.click(),
      ])
      assert.equal(download.suggestedFilename(), `${track.zip}.zip`, name)
      const actual = await readFile(await download.path())
      const expected = await readFile(resolve(root, 'public', href.slice(1)))
      assert.equal(Buffer.compare(actual, expected), 0, `${name} downloaded the exact archive`)
    }
  }

  process.stdout.write(`Verified ${name} (${images.length} screenshots)\n`)
}

async function verifyRoomline(context, profile) {
  const page = await context.newPage()
  const pick = (time) => page.getByRole('radio', { name: new RegExp(time) }).check()
  const save = () => page.getByRole('button', { name: 'Save new time' }).click()
  const currentTime = () => page.locator('#current-time').innerText()
  const status = () => page.getByRole('status').innerText()
  await page.goto(roomlineUrl)
  await pick('13:00')
  await save()
  assert.match(await status(), /Something went wrong/)
  assert.match(await currentTime(), /10:00–11:00/)
  await page.getByRole('link', { name: 'Recovery variant' }).click()
  await pick('13:00')
  await save()
  assert.match(await status(), /Your original 10:00 booking is still confirmed/)
  assert.equal(await page.locator('input:focus').getAttribute('value'), '11:00')
  await page.screenshot({ path: resolve(captures, `roomline-recovery-${profile}.png`) })
  await pick('15:00')
  await save()
  assert.match(await currentTime(), /15:00–16:00/)
  await page.getByRole('link', { name: 'Start over' }).click()
  await pick('13:00')
  await save()
  await page.getByRole('button', { name: 'Cancel' }).click()
  assert.match(await currentTime(), /10:00–11:00/)
  await page.close()
  process.stdout.write(`Verified Roomline recovery and cancellation at ${profile} width\n`)
}

async function verifyPreferences(context, profile) {
  const page = await context.newPage()
  for (const scenario of [
    { fixture: 'pass', attempt: 0, status: 200, checked: true },
    { fixture: 'regression', attempt: 0, status: 200, checked: false },
    { fixture: 'flaky', attempt: 0, status: 503, checked: false },
    { fixture: 'flaky', attempt: 1, status: 200, checked: true },
  ]) {
    const url = new URL(qaDemoUrl)
    url.searchParams.set('fixture', scenario.fixture)
    url.searchParams.set('attempt', scenario.attempt)
    await page.goto(url.toString())
    const checkbox = page.getByRole('checkbox', { name: 'Weekly activity summary' })
    assert.equal(await checkbox.isChecked(), false)
    await checkbox.check()
    const [response] = await Promise.all([
      page.waitForResponse(
        (candidate) =>
          new URL(candidate.url()).pathname === '/api/preferences' &&
          candidate.request().method() === 'POST',
      ),
      page.getByRole('button', { name: 'Save preferences' }).click(),
    ])
    assert.equal(response.status(), scenario.status)
    const feedback =
      scenario.status === 200 ? 'Preferences saved' : 'Could not save preferences. Try again.'
    await page.getByRole('status').filter({ hasText: feedback }).waitFor()
    if (scenario.fixture === 'flaky' && scenario.attempt === 0) {
      await page.screenshot({ path: resolve(captures, `qa-save-error-${profile}.png`) })
    }
    await page.reload()
    assert.equal(await checkbox.isChecked(), scenario.checked)
  }
  await page.close()
  process.stdout.write(`Verified QA pass, regression, and flaky retry at ${profile} width\n`)
}

async function main() {
  await mkdir(captures, { recursive: true })
  const browser = await chromium.launch()
  try {
    for (const [profile, options] of profiles) {
      const context = await browser.newContext(options)
      await Promise.all(
        tracks.map(async (track) => {
          const page = await context.newPage()
          const exceptions = []
          page.on('pageerror', (error) => exceptions.push(error.message))
          await verifyLesson(page, track, 0, 0, profile)
          for (const [week, day] of track.lessons) {
            await verifyLesson(page, track, week, day, profile)
          }
          assert.deepEqual(exceptions, [], `${track.persona} ${profile} page errors`)
          await page.close()
        }),
      )
      await verifyRoomline(context, profile)
      await verifyPreferences(context, profile)
      await context.close()
    }
  } finally {
    await browser.close()
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
