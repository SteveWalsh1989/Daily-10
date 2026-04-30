---
day: 10
title: 'Use branches and worktrees safely'
estimatedMinutes: 10
focus: 'Git'
---

AI agents work best when their changes are isolated. A scratch branch is enough for many tasks. A git worktree is useful when you want a separate folder for a separate stream of work.

Today you will decide when to use each one.

1. Pick a small task you may use later in the program.
2. Ask your local coding tool to help choose the safest setup.

::: prompt Paste this in the local coding tool
I am about to use an AI coding agent on this repo for this task:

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
Give me a short pre-flight checklist for AI-assisted work in a branch or worktree. Include clean status, base branch, task ownership, files to avoid, and how to discard the experiment if it goes wrong.
:::

4. Save the checklist.
5. Do not create a worktree today unless you already understand your repo's git setup. The skill is knowing when isolation matters.

You're done for the day. Tomorrow: learning the local agent loop.

::: takeaway
Use branches and worktrees to keep AI work isolated. One task, one clear workspace, one diff you can explain.
:::
