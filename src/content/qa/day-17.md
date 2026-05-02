---
day: 17
title: 'Diagnose a failing Playwright test'
estimatedMinutes: 10
focus: 'Testing & Debugging'
---

When an automated test fails, the first question is not "how do we make it pass?" The first question is "what kind of failure is this?" Classification matters because a quick test fix can hide a real product bug, data issue, or environment problem.

Today you will classify a Playwright failure before fixing it.

1. Run or find a failing Playwright test.
2. Paste the failure output into Claude.

::: prompt Paste this in Claude Code
This Playwright test failed:

[paste failure output]

Do not edit files yet. Classify the failure:

- Product bug
- Test locator issue
- Timing/wait issue
- Test data issue
- Environment issue
- Assertion is wrong or too strict

For each possible cause, name the evidence that supports or weakens it. Then recommend the smallest next check.
:::

3. Run the smallest next check.
4. If you have a trace, include it.

::: followup Follow up with this
Here is the trace or additional evidence:

[paste trace notes, screenshot description, console/network details]

Update the diagnosis and propose the smallest fix or bug report.
:::

5. Only fix the test if the evidence says the test is wrong.

You're done for the day. Tomorrow: improving test data.

::: takeaway
Classify automation failures before fixing them, or you may hide a product bug by making the test weaker.
:::
