Evaluate a model draft on a known case. Start with the flaky fixture, which a reassuring summary can easily misread.

1. Run `node qa-bot.mjs prompt flaky` and give that output to Claude, or read `drafts/flaky-grounded.json`. Save any new response’s JSON object as `my-flaky-draft.json`.
2. Compare the worked drafts with the evaluator. The second command should exit with code 1.

```sh
node qa-bot.mjs evaluate flaky drafts/flaky-grounded.json
node qa-bot.mjs evaluate flaky drafts/flaky-overconfident.json
```

::: screenshot qa/draft-evaluation

3. Evaluate your draft with `node qa-bot.mjs evaluate flaky my-flaky-draft.json`. Read the claims against A1 and A2 yourself. The program checks outcome, citations and required text. A made-up cause can still be written beside a valid ID.

::: followup Repair one unsupported claim
Revise this draft using the same two attempt rows. Keep the outcome flaky, cite only the supplied IDs and state what would have to be checked before inferring a root cause. Return the same JSON fields.
:::

Try the evaluator again and keep the original and revised drafts for comparison.

::: takeaway
A rubric can catch a changed verdict or invented ID. Human review checks whether the evidence actually supports the words.
:::
