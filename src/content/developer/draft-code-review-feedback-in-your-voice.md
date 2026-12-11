Turn one verified finding into a review comment someone can act on. Use a comment you have permission to share as a style reference, or use these cues: brief, specific, and open to a better fix.

::: prompt Draft a review comment from evidence
Use my style cues [style cues] to draft a review comment for [verified finding]. Name the affected behaviour, the exact case that shows it, and one proposed next step. Keep the wording concrete and mark whether the issue blocks this PR.
:::

Practice finding: the archive fix changes the count rule, but the starter test still covers only open plus done. A concise blocking comment could read: “Could we add one open task and one archived task to the count test? The old filter returns 2 for that case, so an assertion for 1 would prove this fix.”

Confirm the finding against the diff before saving the draft for your review.

::: takeaway
Give a reviewer the behaviour, the evidence, and one clear next action.
:::
