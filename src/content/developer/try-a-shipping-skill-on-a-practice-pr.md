Use an isolated practice remote you own with a feature branch containing the verified count fix. Read the shipping skill and inspect `git remote -v`, the current branch, and the diff. The earlier PR-draft lesson covers Claude Code's native `/ship`; this exercise uses gstack's `/gstack-ship`. [gstack shipping workflow](https://github.com/garrytan/gstack)

::: prompt Check the proposed shipment
From [branch, remote, diff and installed shipping skill], name the proposed base, the changes being published, the checks the skill can run, and the actions visible to others. Wait for my decision.
:::

Run `/gstack-ship` on the intended practice remote. Inspect the resulting PR, including any edits added by the skill. Independently rerun one cited command against the PR head and compare results. Without a practice remote, rehearse locally by checking the same claim in your Day 25 PR draft.

Try Superpowers’ verification-before-completion exercise locally. Run the tests on one revision, save its commit ID and result, then change the count rule on a disposable branch. The recorded result still belongs to the old revision. Rerun the same check and write the observed result beside the revision it actually tested. [Verification skill](https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md)

::: takeaway
Shipping evidence is useful when someone can replay it on the revision under review.
:::
