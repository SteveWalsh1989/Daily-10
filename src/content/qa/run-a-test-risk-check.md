Prioritise the risk of a misleading green result. Start with the four synthetic fixtures in the practice folder and decide what would happen if a teammate relied on each outcome.

| Fixture      | What can go wrong in the handoff                       | Evidence to keep                                  |
| ------------ | ------------------------------------------------------ | ------------------------------------------------- |
| Pass         | One covered flow gets treated as full release coverage | The exact contract and first attempt              |
| Regression   | “200 OK” gets treated as durable success               | Both attempts and the checkbox state after reload |
| Flaky        | The failed first attempt disappears from the summary   | The failure and the successful retry              |
| Inconclusive | A skipped check is treated as clean                    | The missing observation and an owner to obtain it |

1. Circle the most costly misinterpretation for your team. Add its impact and a trigger for escalation.
2. Run `node qa-bot.mjs report inconclusive`. Write one handoff line that avoids claiming anything about how the untested flow behaves.

::: prompt Challenge the evidence
Review this QA handoff for a false sense of confidence:

[paste your handoff line]

What would a release owner reasonably infer? Identify the biggest missing observation and suggest a shorter, more accurate sentence.
:::

::: takeaway
Keep the evidence that would change a release owner’s decision, including missing coverage.
:::
