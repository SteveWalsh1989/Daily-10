---
day: 3
title: 'Research before choosing a direction'
estimatedMinutes: 10
focus: 'Context'
---

Design recommendations improve when they are grounded in patterns, failure modes, and comparable products. Today you will ask Claude to research the decision space before it recommends a direction. This helps you avoid locking onto the first plausible idea and gives you better tradeoffs to bring into design review.

1. Pick a design decision. Use a real one if safe, or this example: whether a signup flow should ask for team details before showing the product.
2. Open two browser tabs.

::: tab Tab 1

::: prompt Paste this prompt and hit Enter
I'm a product designer working on [product or flow].

Should we ask users for team details before they see the product? Recommend a design direction. Do not ask follow-up questions.
:::

3. Switch to Tab 2.

::: tab Tab 2

::: prompt Paste this prompt and hit Enter
I'm a product designer working on [product or flow].

Before recommending a design direction, research the decision space for asking users for team details before they see the product.

Cover:

- Why teams collect this information
- What tends to go wrong
- Patterns from strong onboarding flows
- What user signals we should collect first
- Low-risk ways to test the idea
  :::

::: followup Follow up with this
Now recommend a design direction. Include the recommendation, tradeoffs, rollout idea, and what evidence would change your mind.
:::

4. Compare the two recommendations and note which one gives you better design judgment support.

You're done for the day. Tomorrow: checking design risk early.

::: takeaway
Ask Claude to widen the design space before it narrows to a recommendation.
:::
