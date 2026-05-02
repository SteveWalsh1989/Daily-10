---
day: 2
title: 'Give Claude the test context'
estimatedMinutes: 10
focus: 'Context'
---

Good QA work depends on context: user goals, acceptance criteria, known risks, release scope, existing bugs, and how the feature is supposed to behave. Supplying that context makes Claude more useful because the plan can prioritize must-test paths, exploratory charters, and automation candidates around actual risk.

Today you will compare generic test ideas with context-aware test planning.

1. Open two browser tabs.

::: tab Tab 1

::: prompt Paste this prompt and hit Enter
I need to test a new checkout flow. What should I test? Do not ask follow-up questions.
:::

2. Do not read it yet.
3. Switch to Tab 2 and paste richer context.

::: tab Tab 2

::: prompt Paste this prompt and hit Enter
I need to test a new checkout flow.

Context:

- Users can buy one or more items
- Payment is handled by [payment provider]
- Discounts can be applied
- Guest checkout is allowed
- Logged-in users should see saved addresses
- The release changed [specific change]
- Known risks: [risk 1], [risk 2], [risk 3]
- Acceptance criteria: [paste criteria]

Create a risk-based test plan. Separate must-test cases, nice-to-have cases, exploratory charters, and Playwright automation candidates.
:::

4. Compare the outputs.
5. Save the context template if it helped.

You're done for the day. Tomorrow: asking Claude to research testing risks before planning.

::: takeaway
The more clearly you describe product behavior and risk, the more useful Claude becomes as a QA planning partner.
:::
