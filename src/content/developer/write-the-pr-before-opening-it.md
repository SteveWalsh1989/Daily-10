Draft the pull request while you still remember what you verified. In the practice project, the change fixes the active count when an archive is present. Use the actual test output from your change or the worked result shown below.

::: prompt Draft a local PR description
Write a short pull request draft from [problem], [diff summary], and [test command and observed result]. Use headings for Change and Verification. Include any real gap in the checks. Return the draft here for me to review.
:::

For the practice fix, the verification should name the open-plus-archived case and `node --test task-count.test.mjs`. Read the draft against the diff and save the text locally. That completes the exercise.

::: screenshot developer/archive-pr-draft

### Know what the ship commands do

- **Native Claude Code `/ship`** can commit local changes, push your branch, open a GitHub pull request, run review, and watch the PR for checks and feedback. Review branch rules and any existing auto-merge settings before starting. Inspect all new and changed files. Check the current CLI and GitHub prerequisites. [Anthropic's /ship guide](https://code.claude.com/docs/en/ship-command)
- **Garry Tan's gstack** offers the third-party `/gstack-ship` skill. Its workflow runs tests and review and can update release files, push, and open a PR with evidence. Read the installed skill and check which external reviewers your setup enables. [gstack repository](https://github.com/garrytan/gstack) · [gstack ship skill source](https://github.com/garrytan/gstack/blob/main/ship/SKILL.md)

Both can publish work under your account, so keep this exercise local. On a real change, start either only when the repository and branch are approved for publication.

::: takeaway
Finish the evidence-backed draft before giving a ship workflow permission to act on your branch.
:::
