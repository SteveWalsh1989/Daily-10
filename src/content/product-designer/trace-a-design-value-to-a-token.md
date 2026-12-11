Use a Figma inspect value from an approved button design, or use Roomline's practice reference: the enabled primary button uses the accent colour `#39308f`. In a local copy, temporarily set `.primary` to a slightly different literal such as `#44359a`. Inspect the enabled Save button in browser developer tools.

::: prompt Trace the colour
Trace [reference colour] from the selected element to its CSS rule and the existing custom properties in studio.css. Identify the token's semantic role, other consumers, and the smallest edit that restores the design.
:::

Change the `.primary` declaration back to `var(--accent)`. Compare the computed background of the enabled button with the reference and check the disabled button before selecting a time. Include the selector, variable, and observed value in your review note.

::: takeaway
Follow the reference through the rendered element to the token that owns the design decision.
:::
