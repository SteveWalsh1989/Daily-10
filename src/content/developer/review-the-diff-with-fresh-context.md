In a disposable task-list copy, use the ticket “Only open tasks contribute to the count.” Give a fresh session the starter rule `status !== 'done'` and the starter's two passing tests. Keep the author's explanation out of the first pass. An archived task is a legal input in `task-count.ts`.

::: prompt Review the rule independently
Compare [ticket] with [changed rule and test output]. Give one input that could disprove the requirement, its expected result, and whether the supplied tests exercise it.
:::

Run the proposed case. A single archived task should count as zero. Now give the reviewer the author's argument that the suite is green. Record whether its finding changed and which observation settles the disagreement.

::: takeaway
An independent review is strongest when a reader can run the counterexample.
:::
