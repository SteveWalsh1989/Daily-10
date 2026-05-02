---
day: 4
title: 'Give the smallest useful context'
estimatedMinutes: 10
focus: 'Context'
---

Claude can only reason from the context it has. The trap is swinging between almost no context and a giant paste that hides the task. The useful skill is choosing the few details that let Claude make repo-specific decisions.

Today you will practice giving the smallest useful slice: the goal, the relevant files, the constraints, and the command that proves the answer works. A smaller, sharper prompt gives you an answer you can actually review.

1. Open two browser tabs.

::: tab Tab 1

::: prompt Paste this prompt and hit Enter
I need to add loading and error states to a data-fetching component in a Vue app. How should I do it? Do not ask follow-up questions.
:::

2. Do not read the output yet. In your repo, identify one small component, composable, or utility that has a nearby pattern you could reference.
3. Copy the relevant file or a short excerpt. Do not include secrets.

::: tab Tab 2

::: prompt Paste this prompt and hit Enter
I need to add loading and error states to [component or feature]. Here is the relevant context:

Goal:

- [what should change]

Existing pattern:
[paste a short nearby example]

Current file:
[paste the current file or relevant excerpt]

Constraints:

- Keep the existing component API unless there is a strong reason to change it.
- Match the local naming and state-management pattern.
- The change should pass [test or typecheck command].

Before suggesting code, tell me what context is missing, if any. If the context is enough, propose the smallest safe change.
:::

4. Compare the two answers.
5. Keep a note of what context made the second answer better.

You're done for the day. Tomorrow: asking Claude to research patterns before recommending an approach.

::: takeaway
Good context is not more context. It is the smallest set of details that lets Claude stop guessing and start fitting the repo.
:::
