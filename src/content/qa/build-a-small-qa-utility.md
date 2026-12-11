Practise a safe change to the bot using a packet that cannot be trusted. The practice bot should surface missing evidence instead of letting an ambiguous input look like a pass.

1. Run `node qa-bot.mjs report pass missing.json` from the practice folder. Expect `INCONCLUSIVE` and no usable evidence.
2. Copy `fixtures/pass.json` to `partial-pass.json`, change `"runComplete": true` to `false`, and run `node qa-bot.mjs report pass partial-pass.json`. The attempt is still visible, but the result is inconclusive.
3. Add a check to `verify()` for the incomplete case or document it as a manual check if you are following the lesson without editing code. Run `node qa-bot.mjs verify` afterwards.

::: prompt Review my fail-closed change
Review this small change to the QA bot:

[paste your check or diff]

Explain how the incomplete run is detected. Confirm that the completed pass still passes and that the incomplete packet leaves the verdict inconclusive.
:::

::: takeaway
A reporting utility should preserve usable observations and make a missing prerequisite visible.
:::
