import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright'

if (process.platform !== 'linux' || process.env.GITHUB_ACTIONS !== 'true') {
  throw new Error('Run this capture script in GitHub Actions on hosted Ubuntu.')
}

const images = resolve('../../public/screenshots/qa')
const report = resolve('playwright-report')
const trace = resolve(
  'test-results/preferences-keeps-the-weekly-summary-enabled-after-reload-regression/trace.zip',
)

if (!existsSync(trace))
  throw new Error('Run all practice browser projects first to create the trace.')

const mimeTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.zip': 'application/zip',
}
const traceServer = createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://127.0.0.1')
  const file = pathname === '/course-trace.zip' ? trace : resolve(report, '.' + pathname)
  if (file !== trace && !file.startsWith(report + '/')) {
    response.writeHead(404).end()
    return
  }
  try {
    const bytes = await readFile(file)
    response.writeHead(200, {
      'content-type': mimeTypes[extname(file)] ?? 'application/octet-stream',
      'content-length': bytes.length,
    })
    response.end(bytes)
  } catch {
    response.writeHead(404).end()
  }
})
await new Promise((ready) => traceServer.listen(4175, '127.0.0.1', ready))
const demo = spawn(process.execPath, ['server.mjs'], { stdio: 'inherit' })
try {
  const origin = 'http://127.0.0.1:4174'
  let ready = false
  /* eslint-disable no-await-in-loop -- Poll the demo until it starts listening. */
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const response = await fetch(origin, { signal: AbortSignal.timeout(1000) }).catch(() => null)
    if (response?.ok) {
      ready = true
      break
    }
    await delay(100)
  }
  /* eslint-enable no-await-in-loop */
  if (!ready) throw new Error('The QA demo did not start.')

  await mkdir(images, { recursive: true })
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({
      viewport: { width: 760, height: 390 },
      deviceScaleFactor: 2,
    })
    async function capture(name) {
      await page.screenshot({ path: resolve(images, name + '.png'), animations: 'disabled' })
      process.stdout.write(`${name}\n`)
    }

    await page.goto(origin)
    await page.getByRole('checkbox', { name: 'Weekly activity summary' }).check()
    await page.getByRole('button', { name: 'Save preferences' }).click()
    await page.getByText('Preferences saved', { exact: true }).waitFor()
    await capture('preferences-saved')

    await page.goto(origin + '/?fixture=flaky&attempt=0')
    await page.getByRole('checkbox', { name: 'Weekly activity summary' }).check()
    await page.getByRole('button', { name: 'Save preferences' }).click()
    await page.getByText('Could not save preferences. Try again.', { exact: true }).waitFor()
    await capture('preferences-error')

    await page.goto(origin + '/?fixture=regression')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Space')
    await page.keyboard.press('Tab')
    const focused = await page
      .getByRole('button', { name: 'Save preferences' })
      .evaluate((button) => {
        return button === document.activeElement
      })
    if (!focused) throw new Error('Expected the Save button to have keyboard focus.')
    await capture('keyboard-focus')

    await page.setViewportSize({ width: 1060, height: 640 })
    await page.goto('http://127.0.0.1:4175/trace/index.html?trace=/course-trace.zip')
    await page.getByText('toBeChecked', { exact: false }).last().waitFor({ timeout: 20_000 })
    await page.getByText('toBeChecked', { exact: false }).last().click()
    await page.waitForTimeout(500)
    await capture('regression-trace')
  } finally {
    await browser.close()
  }
} finally {
  demo.kill()
  traceServer.close()
}
