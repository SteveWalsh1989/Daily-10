Save enough evidence for the next person who sees the same symptom. Use your own fix or this practice result: one open task and one archived task displayed a count of `2`, the rule changed to count only `status === 'open'`, and all three tests then passed.

::: prompt Write a four-line fix note
Draft a note from [symptom and input], [cause], [small change], and [observed verification]. Use one line each for Symptom, Cause, Change, and Evidence. Flag any missing reproduction or result.
:::

For the starter, a complete evidence line reads: “`node --test task-count.test.mjs` passed three tests, including the open-plus-archived case.” Check the note against the actual output and save it alongside the issue or your local practice notes.

::: screenshot developer/archived-task-passing-test

::: takeaway
A durable fix note connects one reproducible symptom to the change and the check that proved it.
:::
