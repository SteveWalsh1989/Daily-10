Use a disposable folder for practice or isolate one approved change from your normal work. A branch separates commits. A worktree gives a branch its own working directory and is useful when two changes need separate checkouts.

1. In a Git repo, run `git status --short --branch`. Check the current branch and any uncommitted changes. The practice ZIP can be used as a disposable folder, or you can create a baseline commit using its README.
2. If you have a clean disposable repo, set up a scratch branch with `git switch -c practice/first-edit`. If you already need two independent checkouts, review the [Claude Code worktree guidance](https://code.claude.com/docs/en/how-claude-code-works#work-across-branches) and verify your worktrees with `git worktree list`.
3. Run `git status --short --branch` again. Confirm the branch or worktree and the files Claude should own before asking for edits.

::: screenshot developer/practice-branch

::: takeaway
Write down the checkout, base, and expected files before handing work to an agent. For one disposable exercise, a single workspace is enough.
:::
