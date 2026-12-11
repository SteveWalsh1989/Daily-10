Run a quick structural check before reading a generated PRD line by line. Open a terminal in the [practice pack](/practice/product-manager-prd.zip) and use Node.js to run the included evaluator.

```sh
node evaluate-prd.mjs v1 reference/prd-v1.md
node evaluate-prd.mjs v2 reference/prd-v2.md
```

::: screenshot product-manager/prd-evaluation

Run the check again with your own draft in place of the reference. Try a deliberate mistake on a copy: remove the `[G1]` citation from the conflict section. The evaluator should mark the conflict check as failed. Use the rubric in the README if you do not have Node.js.

::: prompt Investigate one failed PRD check
Using [failed check], [draft excerpt] and [relevant source text], propose the smallest valid correction. State whether the excerpt lacks evidence, has the wrong evidence or uses a different heading or wording. Keep facts and commitments tied to the source.
:::

Restore the correct citation, rerun and check the flagged claim by hand. A passing script checks structure. The reviewer must still read the evidence.

::: takeaway
Use a structural check to find omissions and a human review to confirm accuracy.
:::
