Write acceptance checks for a task before asking Claude to implement it. Use a small change from your own repo or the practice task-list label from Day 2.

::: prompt Ask for acceptance checks
Here is the change I want: [task]. Give me two observable acceptance checks and one behaviour that must stay the same. Include a concrete input and expected output for each check. Wait for me to approve the criteria before proposing code.
:::

For the practice label, a useful answer checks `1 open task` and a plural case like `2 open tasks`. The wording change should leave the task-counting rules alone.

Pick the two checks you would actually run, correct any guesses, and save them in your brief. For a live task, give them to Claude before asking for the smallest implementation plan.

::: takeaway
A useful acceptance check names an input and expected behaviour you can verify.
:::
