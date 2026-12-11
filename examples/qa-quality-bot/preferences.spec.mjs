import { expect, test } from 'playwright/test'

test.beforeEach(() => {
  test.skip(
    test.info().project.name === 'inconclusive',
    'The practice environment is marked unavailable.',
  )
})

test('keeps the weekly summary enabled after reload', async ({ page }, testInfo) => {
  const fixture = testInfo.project.name

  const query = new URLSearchParams({ fixture, attempt: String(testInfo.retry) })
  await page.goto('/?' + query)
  const weekly = page.getByRole('checkbox', { name: 'Weekly activity summary' })
  await expect(weekly).not.toBeChecked()
  await weekly.check()

  const saved = page.waitForResponse(
    (response) =>
      new URL(response.url()).pathname === '/api/preferences' &&
      response.request().method() === 'POST',
  )
  await page.getByRole('button', { name: 'Save preferences' }).click()
  const response = await saved
  await expect(page.getByRole('status')).toHaveText(
    response.ok() ? 'Preferences saved' : 'Could not save preferences. Try again.',
  )

  await page.reload()
  const preferenceAfterReload = await weekly.isChecked()
  await testInfo.attach('qa-observation', {
    body: JSON.stringify({ responseStatus: response.status(), preferenceAfterReload }),
    contentType: 'application/json',
  })

  expect(response.status(), 'Save response status').toBe(200)
  await expect(weekly).toBeChecked()
})
