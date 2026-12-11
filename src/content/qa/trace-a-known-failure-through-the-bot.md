Run `node qa-bot.mjs report regression`, then `node qa-bot.mjs prompt regression`. Compare the first two attempts in `fixtures/regression.json` with the report rows A1 and A2 and the evidence embedded in the prompt. Both HTTP responses succeeded and both persisted values were false.

::: prompt Follow the evidence
Using [packet, report and draft prompt], trace the failed user contract across all three. Draft a handoff with the outcome, evidence IDs, remaining uncertainty, and the next discriminating check.
:::

Save the JSON draft and run `node qa-bot.mjs evaluate regression my-draft.json`. Make a copy of the draft, remove A2 from its evidence IDs, and repeat. The evaluator should flag the missing citation. Check the original prose yourself for the difference between HTTP success and a saved preference.

::: takeaway
Plant a known failure and follow it all the way to the sentence the release owner will read.
:::
