Extract a fresh [task-list starter](/practice/developer-task-list.zip) and save a Git baseline using its README. Create `ticket.md` with four headings: requirement, failing example, allowed files, and verification. Use one open plus one archived task; the expected count is one. Limit edits to `task-count.ts` and its test.

::: prompt Run one ticket through the factory
Read ticket.md. Add the archived-task assertion first and run node --test task-count.test.mjs. Record the observed failure, make the smallest fix, then rerun the same check. Hand the ticket, diff, and both results to a fresh reviewer.
:::

Have the reviewer replay the check from the practice folder. Save a blank copy of the ticket and record your hands-on minutes and corrections for the later comparison. If your team uses Factory, the same ticket can be the input to a Droid session. [Factory getting started](https://docs.factory.com/)

::: takeaway
A repeatable factory starts with one ticket another person can verify end to end.
:::
