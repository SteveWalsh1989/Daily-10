---
day: 32
title: 'Clean up a Claude diff'
estimatedMinutes: 10
focus: 'Quality'
---

Claude-generated branches often contain useful work mixed with noise: broad formatting, renamed variables that did not need renaming, extra comments, speculative helpers, or touched files outside the task. Diff hygiene matters because reviewers need to understand the intended change without sorting through accidental churn.

Today you will practice diff hygiene before PR readiness, so the branch becomes easier to review and easier to trust.

1. Open a branch with a small Claude-assisted diff. If you do not have one, use a previous exercise branch.
2. Ask Claude Code to review the diff for hygiene only.

::: prompt Paste this in Claude Code
Review the current branch diff for hygiene only.

Do not judge whether the feature is good yet. First identify:

- Unrelated file changes
- Formatting-only noise mixed with behavior changes
- Over-broad refactors
- Speculative abstractions
- Renames or comments that do not improve clarity
- Generated files or lockfile changes that need explanation
- Missing tests or verification notes caused by the diff shape

For each issue, tell me whether to keep, revert, split, or explain it.
:::

3. Pick one real hygiene issue.
4. Ask Claude to fix only that issue.

::: followup Follow up with this
Fix only the first real hygiene issue. Do not change the intended behavior. Show me the diff after the cleanup.
:::

5. Read the cleaned diff yourself. If you cannot explain every changed file, keep cleaning.

You're done for the day. Tomorrow: creating a PR readiness command.

::: takeaway
A good Claude-assisted diff should be boring to review: scoped files, clear intent, minimal noise, and verification that matches the change.
:::
