In a disposable copy, run `npm run browser -- --project=regression` after the README setup. Observe the HTTP 200 and lost checkbox state. Now temporarily remove only the final `await expect(weekly).toBeChecked()` assertion from `preferences.spec.mjs`. Leave the reload, evidence attachment, and status checks intact.

::: prompt Challenge the green check
Read [test and recorded attempts]. Identify which user promise is still observed but no longer asserted. Predict what exit result the weakened test will produce against the broken save.
:::

Run the regression project again. The green test can still record `preferenceAfterReload: false`. Restore the assertion and rerun: the same fixture should be red. Finally run `--project=pass` with the full assertion. Save the two verdicts and the one line that distinguishes them.

::: takeaway
A check proves persistence only when losing the value makes the check fail.
:::
