Rerun one important check every time the recovery design changes. The test should be short enough that a reviewer can do it during handoff.

1. Open the **Recovery variant**, choose 13:00, save, then choose 15:00 and save again. Keep the expected outcome from R-03 V2 next to your observation.
2. Ask Claude to format a reusable weekly check. Include what would make you reopen the ticket.

::: screenshot product-designer/interaction-log

::: prompt Write a one-check review routine
Turn this Roomline scenario into one manually runnable check with a starting state, exact actions, expected result and last observed result. Include the evidence ID and one failure condition that should reopen the review. Return a short note I can reuse next week.
:::

**Done when** the repeat check identifies **15:00** as the new confirmed time under the same booking ID. If the technical behavior changes, record the actual result and attach fresh evidence.

::: takeaway
A weekly improvement loop is easier to sustain when it replays one consequential check.
:::
