---
day: 33
title: 'Create a PR readiness command'
estimatedMinutes: 10
focus: 'Delivery'
---

You have now used Claude for scope, tests, implementation, review, and PR writing. Today you will make that pre-PR routine repeatable. The value is consistency: a saved workflow helps you run the same high-signal checks even when you are moving quickly.

In Claude Code this can become a slash command, a saved prompt, or a repo note. The form does not matter. The repeatable checklist does.

::: screenshot shared/claude-code/slash-command-menu

1. Open Claude Code in a repo with a branch diff.

::: prompt Paste this in Claude Code
Create a reusable PR readiness workflow for this repo.

The workflow should:

- Review the current branch diff against the base branch
- Identify correctness risks first
- Check for unrelated changes
- Check whether tests or type checks are missing
- Suggest the smallest fixes only
- Draft a concise PR description after issues are addressed

First, propose the workflow. Do not create files yet.
:::

2. Review the proposed workflow. Remove anything that feels like process theater.
3. Ask it to save the workflow in the most appropriate place.

::: followup Follow up with this
Save this as a Claude Code slash command or repo prompt. Keep it short. Show me the file or note you create.
:::

4. Try it on the current branch.

::: followup Follow up with this
Run the PR readiness workflow on this branch now.
:::

5. Update it if the output is too broad or too soft.

You're done for the day. Tomorrow: making the system suggest improvements.

::: takeaway
Repeatable Claude workflows are most useful when they encode your real review habits, not a bloated checklist.
:::
