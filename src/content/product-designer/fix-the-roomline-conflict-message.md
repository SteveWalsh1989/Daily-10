Open **Recovery variant** in a disposable Roomline copy. Save a 13:00 change and capture the message. To create a copy regression, replace just the two strings in the recovery branch of `showConflict` with “Unavailable” and “Try again.” Reload and repeat. Keep the existing availability and focus logic.

::: prompt Repair the message
Rewrite only the recovery message in studio.js. Name the slot that was taken, what happened to the member's original booking, and the next available action. Preserve the existing controls and booking state.
:::

Compare before and after at the same conflict. The card should still show 10:00. Choose 15:00, save, and confirm the new time. Capture both states and review the diff for copy-only changes. Baseline intentionally has different recovery behavior.

::: takeaway
Recovery copy should describe the action the member can actually take on that screen.
:::
