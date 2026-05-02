---
day: 22
title: 'Scope a QA workflow'
estimatedMinutes: 10
focus: 'Delivery'
---

Last week you picked a QA automation or workflow idea. Today you will scope the smallest useful version before building. This matters because QA automation can become flaky or misleading when the goal, evidence, inputs, and manual boundaries are not defined first.

1. Open `automation/qa-claude-backlog.md`.
2. Choose one idea.

::: prompt Paste this prompt and hit Enter
I want to build this QA workflow:

[paste idea]

Scope it before building.

Tell me:

- The ideal version
- The simplest useful version
- Whether Playwright is the right tool
- Inputs needed
- Output produced
- What evidence it should collect
- What could make it flaky or misleading
- What should stay manual

Do not build yet.
:::

3. Push for a smaller first version.

::: followup Follow up with this
Cut this down to a first version I can build and try this week. What should be excluded for now?
:::

4. Save the build brief.

::: followup Follow up with this
Write a build brief with goal, non-goals, inputs, outputs, files likely involved, Playwright commands if relevant, and validation.
:::

You're done for the day. Tomorrow: building the first version.

::: takeaway
QA automation should start with a small, stable workflow that collects useful evidence.
:::
