---
title: 'Use branches and worktrees safely'
estimatedMinutes: 10
focus: 'Implementation'
---

Claude Code is easier to trust when its changes are contained. A scratch branch is enough for many tasks. A git worktree helps when you need a separate folder for a separate stream of work. The point is to make the experiment easy to review, keep, or throw away.

Today you will decide which setup fits the risk and size of the task before Claude touches files.

1. Pick a small task you may use later in the program.
2. Ask Claude Code to help choose the safest setup.

::: prompt Paste this in Claude Code
I am about to use Claude Code on this repo for this task:

[task]

Do not edit files yet.

Help me choose between:

- Staying on the current branch
- Creating a scratch branch
- Creating a separate git worktree

For each option, explain the risk, when it is appropriate, and what I should check before starting. If you need git status, ask before running anything.
:::

3. Ask for the checklist you would follow.

::: followup Follow up with this
Give me a short pre-flight checklist for Claude-assisted work in a branch or worktree. Include clean status, base branch, task ownership, files to avoid, and how to discard the experiment if it goes wrong.
:::

4. Save the checklist.
5. Do not create a worktree today unless you already understand your repo's git setup. The skill is knowing when isolation matters.

You're done for the day. Tomorrow: setting up useful Claude instructions.

::: takeaway
Isolate Claude's work before it starts. One task, one clear workspace, one diff you can explain.
:::
