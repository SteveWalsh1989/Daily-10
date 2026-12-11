Write a tiny contract for a design-review assistant. Give it one decision and a visible way to detect unsupported claims.

1. For Roomline, choose `evidence/brief.md` and one evidence file as inputs. Use only R-01 for your first pass, which describes screenshots.
2. Define the output as one finding with a criterion, evidence, user consequence, and next check. Add what the assistant should do when evidence is missing.

::: screenshot product-designer/assistant-scope

::: prompt Draft a contract for the assistant
Write a short contract for a review assistant that receives the Roomline brief and one evidence file. It should report up to three findings citing sources, mark unverified interactions, and give one acceptance check. Show an example of a claim it should mark unverified when all it has is R-01.
:::

**Done when** your contract forbids a concrete error. Example: the assistant may use S-04 to say two alternatives are visible. It needs a run to say selecting 15:00 successfully saves.

::: takeaway
A scoped assistant needs an explicit rule for when it cannot support a claim.
:::
