Try one review skill on a small diff, such as the label change from Day 2. In your approved practice folder, create `.claude/skills/pr-review/SKILL.md` with the following content:

```md
---
name: pr-review
description: Review a small branch or working-tree diff for regressions and missing checks.
disable-model-invocation: true
---

Review the diff scope, correctness, and verification. Report one concrete blocker or missing check with its file and reason. If none is visible, report what you inspected. Keep the review read-only.
```

In Claude Code, type `/pr-review` and tell it whether to inspect the working-tree diff or compare against a base branch. If you skipped Git setup, initialise the practice repo using its README and make a small edit after saving the baseline. For browser-only practice, apply the same checklist to the label change manually.

Check one finding against the diff. A useful finding would point to a missing singular-label test when the branch changes `describeOpenCount`.

::: takeaway
A reusable skill should produce a specific, verifiable result on one real input. See the [Claude Code skills reference](https://code.claude.com/docs/en/skills) for where skills load and how manual invocation works.
:::
