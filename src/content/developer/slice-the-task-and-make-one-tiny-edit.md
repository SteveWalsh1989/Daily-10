Repeat the inspect, plan, approve, edit, and verify loop in a disposable copy. Use your own small change or add a test for `describeOpenCount(0)`, which should return `0 open tasks` in the practice task list.

::: prompt Propose the smallest edit first
Task: [small change]. State which file you need to inspect, the one file you expect to edit, and the exact check you will run. Show me the plan and wait for my approval. After I approve, show the diff and the observed check result.
:::

Approve only after you can explain the edit in one sentence. If using the sample task, adding one test to `task-count.test.mjs` is enough. Run `node --test task-count.test.mjs` and expect one more passing test than before. Review the diff for unexpected files.

::: screenshot developer/zero-label-check

If a practice edit grows beyond the ticket, use the [checkpoint recovery exercise](/product-manager/week/6#day-35) on a disposable copy to see which files `/rewind` restores.

::: takeaway
A small edit is complete when you know what changed, why it is in scope, and which check passed.
:::
