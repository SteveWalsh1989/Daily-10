The same workflow can contain deterministic checks and subjective decisions. Open the four fixture reports and draw the line using their actual inputs and outcomes.

| Task                                                                  | Owner                            |
| --------------------------------------------------------------------- | -------------------------------- |
| Run a named test, preserve attempts, compare recorded fields to rules | Playwright and the bot           |
| Draft a summary with cited evidence and a follow-up check             | Claude, supervised by the tester |
| Validate the claim, set priority, and decide if a release can go out  | Human reviewers                  |

1. Place “retry a known fixture,” “infer why a service returned 503,” and “approve the release” into that table. Annotate the decision with the evidence it needs.
2. Run `node qa-bot.mjs report inconclusive`. Decide whether another automated attempt would help or whether a human first needs to restore the missing environment.
3. If you have a CI job for your practice check, identify where both attempt rows and failed traces are retained. Give the artifact a useful name and know how long reviewers can access it.

::: prompt Review a candidate QA automation
I want to automate this QA decision:

[paste the decision and available signals]

Split the work into deterministic operations, drafting that needs review and decisions a person should own. Show one incorrect conclusion a weak signal could produce.
:::

::: takeaway
Automate stable operations and keep ownership of decisions that depend on interpretation and impact.
:::
