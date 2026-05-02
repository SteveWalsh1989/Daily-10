---
day: 9
title: 'Set permissions and boundaries'
estimatedMinutes: 10
focus: 'Quality'
---

Claude Code earns its place by inspecting files, running commands, and making edits. That is also why it needs boundaries. Without them, every local agent session is either too cautious to help or too broad to trust.

Today you will define what Claude Code can do on its own and what needs explicit approval. The goal is useful autonomy, not unlimited authority.

1. Open Claude Code in the safe repo from Day 0.
2. Ask it to propose repo-specific boundaries before doing any task.

::: prompt Paste this in Claude Code
Before we do any coding work in this repo, help me define safe operating rules.

Inspect the repo only if needed. Do not edit files yet.

Create three lists:

- Safe without asking: low-risk inspection or read-only actions
- Ask first: commands or edits that change files, install packages, touch generated files, or affect a broad area
- Stop and require explicit approval: deletes, migrations, secrets, credentials, production data, deployments, destructive git commands, or changes outside the task scope

Also tell me what you need to know about my team or repo before these rules are reliable.
:::

3. Read the rules. Tighten anything too broad.
4. Add your own forbidden areas from Day 0.
5. Keep this as a temporary rule for the rest of the track. Later you may put a refined version in the repo instruction file.

You're done for the day. Tomorrow: using branches and worktrees so Claude's edits stay isolated.

::: takeaway
Give the local agent enough room to help, but define the boundary before the first real edit.
:::
