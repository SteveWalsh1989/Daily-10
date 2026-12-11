Review the bot with a fixture and rubric each week. Start with a concrete failure from the practice drafts.

1. Run `node qa-bot.mjs verify`, then compare the two flaky drafts again. Pick one issue worth tracking, such as an unsupported root-cause claim or a missing original attempt.
2. In your notes, record the fixture, prompt version, outcome match, citation result and whether a human found an unsupported claim.
3. Change one prompt instruction or one rubric criterion. Rerun the same packet and compare before and after. Keep a second fixture, such as inconclusive, aside to check for regressions in the prompt.

::: prompt Review a QA improvement experiment
Here are the results of my QA draft evaluation:

[paste the two rubric records]

Recommend one next change. Name the fixture and the observable rubric result that would show improvement. Preserve human review for whether the claims follow from the evidence.
:::

::: takeaway
Change one part of the workflow at a time and compare it on a fixed case and a second case.
:::
