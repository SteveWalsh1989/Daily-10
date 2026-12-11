At a narrow viewport, imagine the booking actions need more breathing room. Compare two patches: increase padding in the shared `.primary, .quiet` rule or change the `gap` of an action container. Search `index.html` for the consumers, including the end-of-flow links.

::: prompt Map both change surfaces
For [two proposed patches], list the elements and states that would change. Recommend an edit for spacing only between the live booking form actions. Show which selector limits the change to that form.
:::

Try a `#booking-form .actions` gap change in a practice copy. Compare selection, conflict, and confirmation at the same width. Verify the form action spacing changed and that the end actions kept their original spacing.

::: takeaway
Place a change at the narrowest level that owns the behavior you want to alter.
:::
