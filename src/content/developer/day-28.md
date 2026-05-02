---
day: 28
title: 'Scope a developer workflow tool'
estimatedMinutes: 10
focus: 'Delivery'
---

Last week you made a backlog. Today you will pick one idea and scope the smallest useful version. The value is in reducing the idea to a workflow you can actually test, because an ambitious tool that never reaches daily use is just another unfinished branch.

The trap is asking Claude to build the ideal system first. Start with the version you could use tomorrow.

1. Open the backlog from yesterday.
2. Choose one automation or coaching tool.

::: prompt Paste this prompt and hit Enter
I want to build this developer workflow tool:

[paste the idea]

Let's scope it before building.

Tell me:

- The ideal version
- The simplest useful version
- What the user flow looks like
- What input it needs
- What output it produces
- What could go wrong
- Why the simple version is or is not enough

Do not write code yet.
:::

3. Push for a smaller first version if the plan feels heavy.

::: followup Follow up with this
Cut this down to a first version I can build and test in under an hour. What should be excluded for now?
:::

4. Save the scope.

::: followup Follow up with this
Write a short build brief I can give to Claude Code tomorrow. Include goal, non-goals, inputs, outputs, files likely involved, and verification.
:::

You're done for the day. Tomorrow: building the first version.

::: takeaway
Scope the workflow before the implementation. A small useful tool beats an ambitious unfinished one.
:::
