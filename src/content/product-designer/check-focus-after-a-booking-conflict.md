Open Recovery, tab to the time choices, select 13:00 with the arrow keys, and activate Save from the keyboard. Record the focused control immediately after the conflict. Compare with `evidence/R-04-keyboard-log.md`. In a copy of `showConflict`, temporarily remove the recovery branch's `.focus()` call and repeat.

::: prompt Explain the focus change
From [two keyboard walkthroughs], identify the trigger, observed focus destination, and keystrokes to reach the next available time. Write a single acceptance check for the recovery branch.
:::

Restore the focus call and rerun. Focus should land on the first enabled option (11:00); select 15:00 and finish using the keyboard. Record the observation separately from any screen-reader announcement, which needs its own check.

::: takeaway
A keyboard acceptance check names the trigger, the focus destination, and the next action a person can complete.
:::
