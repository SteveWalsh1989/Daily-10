---
day: 26
title: 'Create a PR readiness command'
estimatedMinutes: 10
focus: 'Automation'
---

You have now used AI for scope, tests, implementation, review, and PR writing. Today you will make that pre-PR routine repeatable.

Depending on your tool, this might become a slash command, a saved prompt, a repo note, or a script. The form does not matter. The repeatable checklist does.

1. Open your local coding tool in a repo with a branch diff.

::: prompt Paste this in the local coding tool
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
Save this as a reusable command or prompt for this repo, using the convention this tool supports. Keep it short. Show me the file or note you create.
:::

4. Try it on the current branch.

::: followup Follow up with this
Run the PR readiness workflow on this branch now.
:::

5. Update it if the output is too broad or too soft.

You're done for the day. Tomorrow: making the system suggest improvements.

::: takeaway
Repeatable AI workflows are most useful when they encode your real review habits, not a bloated checklist.
:::
