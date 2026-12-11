Use a bug-report format that makes the report runnable by a teammate. Take yesterday’s risks and turn the repeatable case into a report your team could actually triage.

1. Run `node qa-bot.mjs report regression`.
2. Save this skeleton in `qa-report-template.md`: title, environment and fixture, precondition, steps, expected, actual, reproducibility, evidence IDs, impact and open question.
3. Fill it once by hand. A useful title is “Weekly summary is unchecked after saving and reloading.” The synthetic setup is `fixture=regression` in the local practice app.

::: prompt Review my bug template
Here is my QA bug-report template and a worked synthetic example:

[paste the template and example]

Review it as someone trying to reproduce the bug. Ask for the single missing detail that would most slow you down. Keep the environment, expected behavior, actual behavior, attempt count and cited evidence visible.
:::

Ask someone to follow the steps literally, or follow them yourself in a private window. If they cannot reach the expected start state, clarify the precondition.

::: takeaway
A bug report earns trust when a teammate can replay it and verify the same user-visible failure.
:::
