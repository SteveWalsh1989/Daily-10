Design each fixture so its initial conditions are small and reproducible. The practice app uses one boolean and a scenario name. Playwright creates a fresh browser context for each test, so the browser-stored preference starts empty.

1. Inspect `fixtures/pass.json` and `fixtures/inconclusive.json`. Find what is observed and what stays `null`.
2. Run `npm run browser -- --project=pass` twice, or compare the checked-in pass packet to its contract. The first state should be unchecked for both browser runs. For manual repeats, use a fresh private session or clear the demo site’s storage.
3. Write a fixture card for the unchecked starting state: value, setup, expected transition, reset and whether it is safe to share.

::: prompt Review my test fixture
Here is a proposed synthetic fixture:

[paste fixture and reset steps]

Check that it has one purpose, establishes the initial state, can be safely shared, and is repeatable after a failure or retry. Point out any dependency on data left by a previous test.
:::

The null fields in the skipped fixture reflect missing evidence. Keep that distinction when you make your own case.

::: takeaway
Synthetic data works best when the setup and reset make the starting state repeatable.
:::
