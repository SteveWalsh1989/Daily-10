---
title: 'Review commands before they run'
estimatedMinutes: 10
focus: 'Quality'
---

Claude Code can run commands, but you still own the consequences. A test command, an install command, and a destructive cleanup command should not feel the same. If Claude explains the command first, you can spot file writes, network access, generated output, or risky side effects before they happen.

Today you will make command review part of the workflow, not something you only think about after a failure.

1. Open a repo where you know at least one test, lint, type-check, or build command.
2. Ask Claude Code to classify commands before running anything.

::: prompt Paste this in Claude Code
For this repo, propose the commands you would run to verify a small code change.

Do not run anything yet.

For each command, tell me:

- What it checks
- Whether it changes files
- Whether it needs network access
- How long it usually takes if you can infer that
- What success looks like
- What failure would mean

Flag anything that installs packages, deletes files, runs migrations, deploys, changes generated files, or touches production-like data.
:::

3. Pick one safe verification command.
4. Let Claude run only that command.
5. If it fails, ask for diagnosis before fixes.

::: followup Follow up with this
This command failed:

[paste failure]

Diagnose the failure first. Separate likely causes from confirmed facts. Do not edit files yet.
:::

You're done for the day. Tomorrow: using branches and worktrees so Claude's edits stay isolated.

::: takeaway
Commands are part of the review surface. Know what a command can change before you let Claude run it.
:::
