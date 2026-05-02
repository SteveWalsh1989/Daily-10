---
day: 4
title: 'Run a design-risk check'
estimatedMinutes: 10
focus: 'Quality'
---

Polished designs can still fail because of unclear states, missing edge cases, inaccessible interactions, or trust gaps. Today you will run a quick risk check before investing more design time. The value is catching the issues that are cheaper to address while the direction is still flexible.

1. Choose a design direction, wireframe, or flow.
2. Paste the brief and describe the main screens.
3. Ask Claude to identify the highest-risk parts.

::: prompt Paste this prompt and hit Enter
Act as a senior product designer reviewing this design direction before I invest more time.

Context:

[paste brief or screen description]

Find the biggest risks across:

- User comprehension
- Task completion
- Empty, loading, and error states
- Accessibility
- Trust and privacy
- Mobile constraints
- Engineering complexity
- Stakeholder misunderstanding

For each risk, explain why it matters and the smallest design check I should run next.
:::

4. Pick the top two risks and turn them into next actions.

::: followup Follow up with this
Turn the two highest risks into a short design validation plan I can run this week. Keep it lightweight and specific.
:::

You're done for the day. Tomorrow: teaching Claude your design standards.

::: takeaway
Early design-risk checks keep you from polishing a direction that has unresolved problems.
:::
