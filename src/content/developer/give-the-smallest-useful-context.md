Use the practice task-list wording change from Day 2, or a small change from your own repo. Give Claude the one example, implementation detail, and check it needs to reason about the task.

::: prompt Describe the smallest useful slice
Change: [task]
Example input and expected output: [example]
Relevant code excerpt: [relevant excerpt]
Known check: [verification command]
Tell me whether you have enough context to propose a small change. Name any missing fact and which file would answer it before asking for more code.
:::

For the singular label, start with `describeOpenCount`, the existing plural test, and the expected text `1 open task`. Leave the UI and task-counting rules out of the brief unless the answer shows why they are needed.

Save the brief when you can point to the evidence behind every request in it.

::: takeaway
Add context when it resolves a specific uncertainty. A concrete example often does more than another file.
:::
