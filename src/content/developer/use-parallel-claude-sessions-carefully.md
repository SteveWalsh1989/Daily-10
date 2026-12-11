Split one task only if the two parts can proceed from a shared baseline. Use a disposable practice project and plan a read-only review alongside one implementation.

| Session     | Inputs                                       | Output                                           |
| ----------- | -------------------------------------------- | ------------------------------------------------ |
| Implementer | Starter repo and the archived-task assertion | Count change and test output in its own worktree |
| Reviewer    | Acceptance checks and the same base commit   | A read-only list of cases to verify              |

::: prompt Check whether the split is worth it
Given [task], [base commit or starting state], and [two proposed work lanes], identify any overlap in files or decisions. Describe one integration order and who should run the final check. If the second lane would wait on the first, suggest one sequential pass.
:::

For the example, integrate the implementation first, then compare its diff with the review notes and run `node --test task-count.test.mjs` once against the integrated state. Confirm each working directory and branch with `git worktree list` before editing. [Anthropic's session and worktree guidance](https://code.claude.com/docs/en/how-claude-code-works#work-across-branches)

::: screenshot developer/parallel-worktrees

::: takeaway
Parallel sessions need an agreed baseline, clear ownership, and one check after integration.
:::
