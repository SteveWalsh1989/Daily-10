Run the assistant again with intentionally incomplete evidence. Revise any part of your review instructions that allows a screenshot to be confused with a tested interaction.

1. Use `/design-review evidence/R-01-screen-inventory.md` or give a fresh chat the skill body, brief and R-01 only. Ask it to check the recovery variant.
2. Look for an unsupported claim about focus, announcing errors, or completing a save. If the response scopes everything correctly, try the claim “S-04 proves focus moved to 11:00” as a challenge.

::: screenshot product-designer/recovery-mobile

::: prompt Tighten the review instructions
Audit this finding and show what the supplied screenshot or inventory supports. Mark the rest Unverified and propose the smallest test. Give me one sentence to add to the skill that would make this boundary clearer on the next run.
:::

3. Compare the result with R-04 case K2 or reproduce the keyboard path. Only the logged or repeated interaction supports where focus moved.

**Done when** your amended instructions correctly classify the challenge on a replay.

::: takeaway
Challenge a review skill with incomplete evidence before relying on its conclusions.
:::
