---
day: 2
title: 'Give Claude the right design context'
estimatedMinutes: 10
focus: 'Context'
---

Claude cannot infer product strategy, constraints, or user intent from pixels alone. Today you will build a compact design brief that gives Claude the minimum useful context before it gives advice. The value is sharper critique: it can focus on the real user goal, product tradeoff, and feedback scope instead of reacting only to the visible screen.

1. Pick a screen or flow you are allowed to discuss.
2. Write three rough bullets: who it is for, what they are trying to do, and what feels unresolved.
3. Ask Claude to turn those bullets into a sharper brief.

::: prompt Paste this prompt and hit Enter
Turn these rough notes into a compact design brief for Claude-assisted critique.

Rough notes:

[paste your rough notes]

The brief should include:

- User and situation
- User goal
- Business or product goal
- Design constraints
- Known tradeoffs
- What kind of feedback I want
- What feedback would be out of scope
  :::

4. Use the brief with the screen or flow.

::: followup Follow up with this
Use this brief to critique the screen or flow. Focus on the most important design decisions, not small visual preferences.
:::

You're done for the day. Tomorrow: researching before choosing a direction.

::: takeaway
The smallest useful design context usually beats a long, vague prompt.
:::
