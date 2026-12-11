Turn test outcomes into reviewable follow-up. Make a short release note with a row for each of the practice scenarios. Include outcome, evidence, remaining question, owner and next action.

| Practice run | Outcome                            | Remaining question                                                   | Next action                                   |
| ------------ | ---------------------------------- | -------------------------------------------------------------------- | --------------------------------------------- |
| Pass         | Pass on first attempt              | Does the setting also persist on supported browsers beyond this run? | Check the release browser matrix              |
| Regression   | Repeated mismatch after reload     | Where does the returned value diverge?                               | Compare the response body and displayed state |
| Flaky        | Failed first attempt, passed retry | How often does the initial 503 occur outside the fixture?            | Ask the owner to check comparable runs        |
| Inconclusive | Check was skipped                  | What would let the check run?                                        | Restore availability and rerun                |

1. Add attempt IDs and one owner to two rows. `A1` is local to each report, so write `flaky/A1` in your tracker when rows share a page.
2. Add the practice app and the precise acceptance criterion at the top. That context keeps a narrow pass in scope.

::: prompt Review the release-risk tracker
Here is my QA tracker:

[paste your tracker]

Flag any row that implies broader coverage than the evidence supports. For each unresolved item, check that the next action has an owner and an observable result.
:::

::: takeaway
A useful tracker makes the outstanding evidence and the next owner easy to see.
:::
