Turn a useful review question into a command you can run again. You'll review the task-list label change and verify one finding yourself.

### Give the skill a home

Open your practice repository in the editor. If you skipped Git setup, follow the starter README to save a baseline. Make the Day 2 label change after that baseline so `git diff` shows it. In the project root, create `.claude/skills/pr-review/SKILL.md` and paste:

```md
---
name: pr-review
description: Review a small diff for regressions and missing checks.
disable-model-invocation: true
---

Read the diff. Find one concrete regression or missing check. Name the file,
the input that exposes it, and the expected result. If the diff covers the
case, point to the evidence. Keep the review read-only.
```

::: screenshot developer/review-skill-file

### Run the review on one change

Open Claude Code in the same project and type `/pr-review Inspect the working-tree diff for the task-list label change.` The frontmatter makes this a skill you invoke explicitly. If the command is missing, check the exact folder and file name, then start a fresh session in the project. See [Anthropic's skills reference](https://code.claude.com/docs/en/skills).

::: screenshot developer/project-skill-menu

Open `task-count.test.mjs` alongside the diff. If the implementation now handles one open task but the tests still check only two, the missing check is a count of one with the expected label `1 open task`. If that assertion already exists, the reviewer should point to it. Verify the claim against the file.

::: note Browser option
Paste the review instructions and the short diff into chat. You can practise checking a finding before installing the CLI.
:::

::: takeaway
A useful review skill gives you something you can check in the code. Keep the evidence for one finding with the skill.
:::
