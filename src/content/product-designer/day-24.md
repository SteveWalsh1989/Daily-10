---
day: 24
title: 'Improve it from real use'
estimatedMinutes: 10
focus: 'Delivery'
---

The first version of a workflow usually fails in specific ways: too generic, too long, missing an input, or too confident about weak evidence. Today you will improve only the smallest broken part. This keeps the workflow grounded in real use instead of expanding around imagined future cases.

1. Open yesterday's workflow.
2. Gather one real or sanitized test case.
3. Ask Claude to review the workflow output against the intended quality bar.

::: prompt Paste this prompt and hit Enter
Review this product-design workflow after real use.

Workflow:

[paste workflow]

Test input:

[paste input]

Output:

[paste output]

Quality bar:

[paste quality bar]

Identify:

- What worked
- What failed
- What was missing
- What was too generic
- What should stay manual
- The smallest change to improve version two
  :::

4. Make only one improvement.
5. Save the improved version with a short note about what changed.

You're done for the day. Tomorrow: drafting design feedback in your voice.

::: takeaway
Improve Claude workflows from real failures, not hypothetical future use cases.
:::
