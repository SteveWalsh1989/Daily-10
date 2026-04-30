---
day: 37
title: 'Use parallel agents carefully'
estimatedMinutes: 10
focus: 'Workflow'
---

Multiple agents or worktrees can save time when tasks are independent. They can also create merge conflicts, duplicated work, and inconsistent decisions.

Today you will learn when parallel AI work is appropriate.

1. List two or three tasks from a real project or imagined branch.
2. Ask AI whether they can be split safely.

::: prompt Paste this prompt and hit Enter
I have these developer tasks:

[tasks]

Tell me whether any of them should be split across separate AI agents, chats, branches, or worktrees.

For each possible split, define:

- What each agent owns
- Files or areas each agent must avoid
- Shared decisions that must be made first
- Verification each agent should run
- Integration order
- Why parallel work is or is not worth it

If the tasks are too coupled, say so clearly.
:::

3. Look for overlap. If two agents would touch the same files, the split is probably not worth it.
4. Ask for a safer version.

::: followup Follow up with this
Reduce this to the safest useful split. If the safest option is one agent doing the work sequentially, recommend that instead.
:::

5. Save the rule for later. Do not run parallel agents today unless the work is genuinely independent.

You're done for the day. Tomorrow: deciding when not to use AI.

::: takeaway
Parallel agents help when ownership is clear and files do not overlap. If coordination is the hard part, parallelism usually makes the work worse.
:::
