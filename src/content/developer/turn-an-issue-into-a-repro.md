Use a real issue or this practice report: “Archived tasks still show up in the active total.” Open a fresh [practice task list](/practice/developer-task-list.zip) if you are joining here.

::: prompt Turn the report into an executable repro
Report: [issue]. Write the smallest reproduction with starting state, action, expected result, and actual result. Mark any fact I still need to verify. Keep the reproduction independent of a proposed fix.
:::

In the sample app, start with one open, one archived, and one done task. The screen says `2 open tasks` when it should say `1 open task`. Archive the one open task. The count stays at `2` when it should drop to `0`. If you skipped the browser preview, call `countOpenTasks` with the same statuses or write down the input for the test lesson.

::: screenshot developer/archive-repro

Save the steps and both observed values in the issue note.

::: takeaway
A reproduction gives the next developer a specific input, an action, and a mismatch they can check.
:::
