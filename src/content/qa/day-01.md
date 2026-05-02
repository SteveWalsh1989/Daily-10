---
day: 1
title: 'Define good testing before writing tests'
estimatedMinutes: 8
focus: 'Foundations'
---

Claude can generate many test cases quickly. That is not the same as generating good tests. Today's technique is to ask Claude to define the quality bar before it writes any test cases. This helps immediately because you can judge whether the generated set covers real risk, automation value, and release confidence instead of just producing a long checklist.

1. Open claude.ai in two browser tabs.

::: tab Tab 1

::: prompt Paste this prompt and hit Enter
I'm a [your QA role] testing a login flow for a web app. Write test cases for it. Do not ask follow-up questions.
:::

2. Do not read the output yet. Switch to Tab 2.

::: tab Tab 2

::: prompt Paste this prompt and hit Enter
I'm a [your QA role] testing a login flow for a web app. Before writing test cases, define what a high-quality test set should cover. Include happy path, negative cases, security-sensitive behavior, accessibility, edge cases, and what should be automated versus manually explored.
:::

::: followup Follow up with this
Now write the test cases using that quality bar. Keep them grouped by risk and mark which ones are best suited for Playwright automation.
:::

3. Compare the two outputs.
4. Notice whether the second version is better organized by risk and automation value.

You're done for the day. Tomorrow: giving Claude the product context it needs.

::: takeaway
Claude's test generation improves when it first has to name what good coverage means.
:::
