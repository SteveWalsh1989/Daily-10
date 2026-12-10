Open a fresh [practice task list](/practice/developer-task-list.zip), or use the reproduction from your own repo. The example should count one open task when there is also one archived task.

::: prompt Add only the regression test
Add one case in `task-count.test.mjs` with one open task and one archived task. Expect `countOpenTasks` to return `1`. Follow the existing test style, leave `task-count.ts` alone, and run `node --test task-count.test.mjs`.
:::

On the starter code, the new case should fail because the actual count is `2` and the expected count is `1`. The two starter cases should still pass. If your result fails for a missing import or invalid fixture, fix the test setup first.

::: screenshot developer/archived-task-failing-test

Keep the failure output and the test for the next lesson.

::: takeaway
The red test is ready when it fails for the same behaviour the issue describes.
:::
