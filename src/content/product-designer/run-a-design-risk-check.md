Review the harm that would be hardest for a studio member to undo. Finding another time matters, but losing a confirmed booking in the process would matter more.

1. Open `evidence/brief.md` and `evidence/R-03-interaction-log.md`. Find two checks for the original booking: immediately after conflict, and after cancellation.
2. Ask Claude to rank one risk and suggest evidence that could rule it out.

::: screenshot product-designer/recovery-risks

::: prompt Rank the highest-impact risk
Use the Roomline brief and interaction log. Identify the most consequential risk for a member who tries 13:00 and then cancels. Separate what the local interaction log supports from what the shipped service would still need to demonstrate. Write one action and expected result I could test.
:::

3. In **Baseline**, trigger the 13:00 conflict and select **Cancel**. Check **10:00–11:00** or compare your expected result with R-03 case B2.

**Done when** you have a named risk, a fixture result, and a separate production check. The fixture verifies the cancellation outcome locally. The actual service needs its own booking-state check after concurrent changes.

::: takeaway
Rank risks by user consequence and name the evidence needed for each.
:::
