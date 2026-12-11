Build a small check for design handoff notes. It should flag claims that lack a source before the notes reach a reviewer.

1. In a spreadsheet with columns **Claim**, **Evidence ID**, and **Status**, enter “Save at 15:00 succeeds in the recovery prototype” and “A screen reader announces the conflict.” Enter **R-03 V2** for the first row and leave the second evidence cell empty.
2. In the first status cell, enter `=IF(B2="","Needs evidence","Source listed")` and copy it to the second row.

::: screenshot product-designer/evidence-checker

::: prompt Check the utility against the example
Review this three-column claim checker. Give me one sample row it should flag and one row it should accept, using the Roomline cases. State what “Source listed” establishes and what a person still has to verify.
:::

**Done when** the second row shows **Needs evidence**. Change the first evidence ID to **S-04** and see that the formula still shows **Source listed**. The formula catches missing references. You still need to decide whether the source proves the claim.

::: takeaway
A small utility can catch omissions while leaving evidence quality to a reviewer.
:::
