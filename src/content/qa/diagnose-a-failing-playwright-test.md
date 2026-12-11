Use the first failed action to decide where to look. A timeout is a symptom. The locator, request status and page state help distinguish product behavior from test or environment setup.

1. Run `node qa-bot.mjs report regression` and `node qa-bot.mjs report flaky`. For the browser path, run `npm run browser -- --project=flaky` and compare the original attempt to its retry.
2. For the repeated regression, locate the failed checkbox assertion after reload. For the flaky case, find the Save status mismatch. Locators found both controls in these attempts.
3. Compare the first failed run to the retry before you increase a timeout or add a retry. The failed attempt’s trace is retained by the practice configuration.

::: screenshot qa/flaky-attempts

::: prompt Diagnose before editing
Here are the first failing assertion and the nearby observations:

[paste the failure and attempt rows]

List the strongest observed clue, the most likely category and one targeted check that would tell a product behavior apart from a locator, test-data or environment problem.
:::

To watch a longer-running check, practise [polling a fixture and cancelling the loop](/developer/week/9#day-54).

::: takeaway
Keep the failure visible while you gather the smallest observation that distinguishes possible causes.
:::
