Review the change a teammate will receive. Use an approved branch or [the practice task list](/practice/developer-task-list.zip) with the archived-task fix. In a committed branch, substitute the actual target branch for `main` in `git diff main...HEAD`. Use `git diff HEAD` for uncommitted changes to tracked files and `git status --short` to see any new files.

::: prompt Run one read-only branch review
Read [the diff against the target base] and [verification output]. Check whether the described behaviour, the files changed, and the test evidence agree. Return one concrete blocker or the strongest missing check. For each point, cite the affected file and the input or output that confirms it.
:::

Confirm the finding yourself. In the example, `git diff --stat` shows only `task-count.ts`, so open `task-count.test.mjs` and check for the archived case. A passing starter suite can still miss the changed behaviour.

::: screenshot developer/review-code-only

::: takeaway
Review the intended comparison base and independently verify the one finding that would change your next action.
:::
