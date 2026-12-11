Start a clean practice copy. Add an assertion that `describeOpenCount(1)` returns `1 open task` and leave the implementation untouched. Write a handoff saying “Singular fixed; checks green.” Give the next session the folder and that note. Keep the assertion as uncommitted work.

::: prompt Reconcile the handoff
Inspect the working diff and run node --test task-count.test.mjs. List what is present on disk, what the check establishes, and the next edit needed. Preserve the existing assertion.
:::

The starter returns `1 open tasks`. Fix the singular branch, rerun the suite, and compare the final diff with the incoming one. The new handoff should identify the inherited assertion and the observed result.

::: takeaway
Resume from the working tree and the latest check, even when the previous summary sounds certain.
:::
