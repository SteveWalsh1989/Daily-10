Start with the green archived-task test from Day 19. If you are starting here, [download the practice task list](/practice/developer-task-list.zip) and use the worked result below to rehearse the decision in chat.

1. Run `node --test task-count.test.mjs` to record your baseline.
2. Ask Claude to preview one refactor. Compare the preview against the three statuses `open`, `done`, and `archived`.
3. If the change makes the rule easier to read, apply it in your practice copy and rerun the same check. Keep the two outputs with the diff.

::: prompt Preview a behaviour-preserving refactor
Show how you would extract the open-task predicate into a named function in task-count.ts. Keep the public functions and their behaviour intact. Show the proposed diff and explain what the test covers. Wait before editing.
:::

A possible result is an `isOpenTask` predicate that still checks exactly `task.status === 'open'`. In the small starter, the inline comparison already reads clearly, so keeping it is a reasonable review decision. Either way, confirm the test set still passes.

::: screenshot developer/refactor-check

::: takeaway
Run the same check on both sides of a refactor and keep the edit only if it improves the code you have to maintain.
:::
