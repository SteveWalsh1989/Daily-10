---
day: 36
title: 'Compare models without vibes'
estimatedMinutes: 10
focus: 'Tools'
---

Model comparisons are easy to do badly. The answer that sounds more confident is not always better. Today you will compare two Claude tiers, for example Sonnet vs Opus or Haiku vs Sonnet, against a rubric instead of vibes. The value is learning which output you should trust for a specific developer task, not which model sounds more polished.

1. Choose two Claude tiers your plan supports.
2. Pick one small developer task that can be judged without touching sensitive code.
3. Send the same prompt to both tiers — easiest in two browser tabs on claude.ai with the model selector set differently in each.

::: prompt Paste the same prompt into both tabs
I need help with this developer task:

[task]

Before giving the answer, state your assumptions. Then provide the smallest useful response and the verification I should use before trusting it.
:::

4. Paste both outputs into one chat and ask for a rubric-based comparison.

::: followup Follow up with this
Compare these two outputs using this rubric:

- Correctness
- Clear assumptions
- Fit for the task
- Simplicity
- Risk awareness
- Verification quality
- Things I would need to check myself

Do not choose the more confident answer by default. Choose the answer I should trust more and explain why.
:::

5. Save what you learned in your model-selection rules.

You're done for the day. Tomorrow: splitting work across agents only when it is worth it.

::: takeaway
Judge Claude tiers by task fit, assumptions, risk handling, and verification. Confidence is not evidence.
:::
