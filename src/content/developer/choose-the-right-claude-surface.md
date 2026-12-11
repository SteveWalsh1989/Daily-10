Use the same task on two surfaces. The practice task list shows `1 open tasks` when the count is one. The goal is to fix that label and keep `0 open tasks` and `2 open tasks` valid.

1. In [Claude.ai](https://claude.ai/), ask for acceptance criteria and an example test. Give it only the description above.
2. In Claude Code, open the extracted [practice task list](/practice/developer-task-list.zip) and try the prompt below. If you need to install Claude Code, use the [Day 8 setup lesson](/developer/week/2#day-8). In a browser-only session, paste the two small practice files and compare the proposed change against the same criteria.

::: prompt Try this on the practice task list
When there is one open task, the label should read `1 open task`. Keep the plural labels for zero and two. Inspect `task-count.ts` and `task-count.test.mjs`, then show the proposed change and test before editing. Wait for my approval.
:::

3. In a disposable copy, approve the small change or apply it yourself. Read the diff and run `node --test task-count.test.mjs`. Expect three passing tests if you added one singular-label case to the two starter checks.

::: screenshot developer/singular-label-check

::: takeaway
Use browser chat to sharpen a brief. Use the local coding surface when the decision depends on actual files, a diff, or a runnable check.
:::
