Run the two-part workflow. Playwright or a fixture supplies the evidence. The bot assigns an outcome from that evidence and prepares a small packet for review.

1. From the practice folder, verify the fixtures and inspect the regression report.

```sh
node qa-bot.mjs verify
node qa-bot.mjs report regression
```

::: screenshot qa/fixture-baseline

2. If you have Playwright set up, run `npm run browser -- --project=regression`, then `node qa-bot.mjs report regression evidence/regression.json`. The test exits nonzero because both attempts fail. The evidence file should still show both attempts.
3. Prepare the model’s input with `node qa-bot.mjs prompt flaky`. Read it before sharing. Paste the synthetic packet into Claude or inspect `drafts/flaky-grounded.json` for a worked handoff.

::: prompt Check the workflow wiring
My practice bot classifies recorded Playwright attempts and prepares a draft prompt from those fields. Explain how I can verify that the report describes the intended run and that the model received the same evidence IDs.
:::

The classifier stores observations and labels. Keep the model’s draft in its own file so you can compare it against the source.

Once you have a reviewed draft, [pass the same evidence through a schema-constrained CLI handoff](/qa/week/7#day-37) and compare structural and factual checks.

::: takeaway
Separate the repeatable verdict from the drafted interpretation so each can be verified.
:::
