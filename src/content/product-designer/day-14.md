---
day: 14
title: 'Audit the inbox for design signals'
estimatedMinutes: 10
focus: 'Communication'
---

Design signals often hide inside Slack threads, tickets, support notes, sales comments, and stakeholder feedback. Today you will separate useful signals from noise. This helps you catch patterns and design opportunities that would otherwise stay buried as one-off messages.

1. Gather a small set of safe messages or notes.
2. Remove names and sensitive customer details.
3. Ask Claude to extract design-relevant signals.

::: prompt Paste this prompt and hit Enter
Review these messages and notes for product-design signals.

Input:

[paste sanitized messages or notes]

Extract:

- Usability issues
- Repeated user needs
- Confusing copy or concepts
- Stakeholder concerns
- Product risks
- Design opportunities
- Items that need more evidence before action

Group related items and suggest the next design action for the top three.
:::

4. Decide which signals belong in a research note, design brief, or backlog item.

You're done for the day. Tomorrow: profiling a key stakeholder.

::: takeaway
Inbox review gets useful when Claude groups design signals and separates evidence from opinion.
:::
