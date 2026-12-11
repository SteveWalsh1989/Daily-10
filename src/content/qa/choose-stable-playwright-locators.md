Give the test a locator that describes the control users interact with. The practice app exposes a checkbox named “Weekly activity summary” and a button named “Save preferences.”

1. Open `preferences.spec.mjs`. Compare the checkbox locator with a CSS chain that depends on the control being the first input in a form.
2. Try the role and accessible name together.

```js
const weekly = page.getByRole('checkbox', { name: 'Weekly activity summary' })
await expect(weekly).toBeChecked()
```

3. If two controls match, scope the locator to the right form or region and keep the name specific. Use an agreed `data-testid` where an explicit test contract is helpful. A missing accessible name on a user-facing control is a finding worth recording.

::: prompt Review one locator
Review this Playwright locator and the relevant markup:

[paste one locator and its markup]

Give me a stable version using the role and accessible name where possible. If the locator matches multiple controls, suggest a user-meaningful scope.
:::

::: followup Tighten a locator without hiding a failure
Update one Playwright test to use a stable, user-facing locator. Keep the assertion and run the targeted test. If the accessible name is missing, show me that evidence before proposing a test ID.
:::

Run `npm run browser -- --project=pass` after a change. See [Playwright’s locator guide](https://playwright.dev/docs/locators).

::: takeaway
A meaningful locator makes the test more precise and can reveal a control whose name needs fixing.
:::
