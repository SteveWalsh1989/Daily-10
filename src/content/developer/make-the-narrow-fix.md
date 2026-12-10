Use the failing check from Day 18. If you are starting here, [download the practice task list](/practice/developer-task-list.zip), then add a test for one open and one archived task that expects `1`.

::: prompt Make the smallest verified fix
The new archived-task test expects `1` but gets `2`. Propose a change confined to `countOpenTasks` in `task-count.ts`. Wait for my approval, keep the regression test intact, and run the same `node --test task-count.test.mjs` check after the edit.
:::

On the sample, the filter should count only `status === 'open'`. Check that the added test and the two starter tests pass. Review why the prior condition included archived tasks and make sure the diff does not include unrelated edits.

::: screenshot developer/archived-task-passing-test

::: takeaway
Keep the regression test intact and use the same check before and after the smallest fix.
:::
