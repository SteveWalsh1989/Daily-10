Prepare a five-minute handoff so someone else can try the workflow. Use this sequence: define the behaviour, make a red check, make the smallest change, and rerun the same check.

::: prompt Draft a short practice handoff
Write three steps a teammate can follow in five minutes using [safe starter], [expected before and after results], and [one verification command]. Identify the one decision they should make themselves and supply the expected test result.
:::

For the [practice task list](/practice/developer-task-list.zip), point them to `task-count.ts`, `task-count.test.mjs`, and `node --test task-count.test.mjs`. Ask them to choose the fixture that distinguishes the old behaviour. One open and one archived task should change from `2` to `1`. Try the instructions yourself in a fresh copy or have a willing colleague read through them.

::: screenshot developer/archived-task-failing-test

::: takeaway
A repeatable handoff gives a teammate safe inputs, one meaningful choice, and a result they can check.
:::
