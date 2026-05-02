---
day: 4
title: 'Run a decision-risk check'
estimatedMinutes: 10
focus: 'Quality'
---

PM work often happens in ambiguous, high-stakes spaces: customer commitments, prioritisation, org tradeoffs, and launches. Claude can help, but you need to validate its reasoning. These checks are valuable because they expose missing facts, stakeholder objections, and verification needs before a recommendation becomes your recommendation.

Today you will run four checks on a product recommendation.

1. Ask Claude for advice on a product decision.

::: prompt Paste this prompt and hit Enter
I'm a [your job title] at [where you work]. We have a feature request from a large customer that would take two sprints and mostly benefit them. Sales says it could help close the renewal. Engineering is worried it pulls us away from the roadmap. What do you recommend? Do not ask follow-up questions.
:::

2. Read the answer once.
3. Run these checks one at a time.

::: followup Check 1: confidence
How confident are you in this recommendation? What facts would increase or decrease your confidence?
:::

::: followup Check 2: missing context
What context would make this recommendation wrong or incomplete?
:::

::: followup Check 3: stakeholder view
How would Sales, Engineering, Customer Success, Finance, and the customer each object to this recommendation?
:::

::: followup Check 4: verification
What should I verify before taking this recommendation to leadership?
:::

4. Notice how the recommendation changes when challenged.

You're done for the day. Tomorrow: teaching Claude your standards with examples.

::: takeaway
Claude's recommendations should be pressure-tested from confidence, context, stakeholder, and verification angles before you use them.
:::
