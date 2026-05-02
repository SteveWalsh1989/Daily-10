---
day: 12
title: 'Choose stable Playwright locators'
estimatedMinutes: 10
focus: 'Testing & Debugging'
---

Many flaky browser tests start with brittle selectors. Playwright encourages locators that match how users and assistive technologies understand the page: roles, labels, names, and text. Better locator choices reduce flake and often reveal accessibility gaps that deserve product attention.

Today you will use Claude to improve locator choices.

1. Pick a Playwright test or a page you want to test.
2. Paste the relevant markup or test snippet.

::: prompt Paste this prompt and hit Enter
Review these Playwright locators or this page markup:

[paste test or markup]

Recommend stable locator strategies. Prefer:

- getByRole
- getByLabel
- getByText where appropriate
- getByTestId only when user-facing locators are not stable enough

Explain which selectors are brittle and why.
:::

3. If you are in the repo, ask Claude to update one test.

::: followup Follow up with this
Update one Playwright test to use more stable locators. Keep behavior the same and run the targeted test.
:::

4. If the app needs better accessible names, note that as a product or dev follow-up rather than hiding it with a brittle selector.

You're done for the day. Tomorrow: making daily QA planning repeatable.

::: takeaway
Stable locators make tests less flaky and often reveal accessibility gaps in the product.
:::
