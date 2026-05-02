---
day: 9
title: 'Create an exploratory test charter'
estimatedMinutes: 10
focus: 'Testing & Debugging'
---

Exploratory testing is stronger when it has a mission. A charter tells you what to explore, what risks to watch, and what evidence to collect. This makes the session easier to run and easier to explain afterward because the goal, risk, and stopping point are explicit.

Today you will create a charter with Claude.

1. Pick a feature or flow.
2. Open your QA operating folder.

::: prompt Paste this prompt and hit Enter
Create an exploratory test charter for [feature or flow].

Context:

- Feature goal: [goal]
- Recent changes: [changes]
- Known risks: [risks]
- Platforms: [browsers/devices]
- Test data available: [data]

The charter should include:

- Mission
- Areas to explore
- Risks to target
- Data variations
- Accessibility checks
- Evidence to collect
- Stop conditions
  :::

3. Review the charter.
4. Ask Claude to turn it into a timed session.

::: followup Follow up with this
Turn this into a 30-minute test session plan with checkpoints at 10, 20, and 30 minutes. Include what notes I should capture.
:::

5. Save the charter.

You're done for the day. Tomorrow: turning findings into clean bug reports.

::: takeaway
Exploratory testing works better when Claude helps you define the mission, risks, and evidence before you start clicking.
:::
