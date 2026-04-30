---
day: 38
title: 'Know when not to use AI'
estimatedMinutes: 10
focus: 'Judgment'
---

A mature AI workflow includes restraint. Some tasks should be done manually, discussed with a human, or handled with AI only as a coach.

Today you will define your own stop rules.

1. Pick three tasks: one low-risk, one ambiguous, and one sensitive or high-stakes.
2. Ask AI to classify whether it belongs in the workflow.

::: prompt Paste this prompt and hit Enter
Classify these tasks by how I should use AI:

[tasks]

Use these categories:

- Use AI directly
- Use AI as a coach or reviewer only
- Do the work manually first, then use AI to improve clarity
- Do not use AI for this task
- Ask a human before using AI

For each task, explain the reason. Consider privacy, secrets, customer data, production risk, learning value, unclear requirements, and whether a human conversation would be faster.
:::

3. Turn the result into personal stop rules.

::: followup Follow up with this
Turn this into a short "when not to use AI" checklist for my developer workflow. Keep it practical and strict.
:::

4. Save the checklist in your notes or repo instructions if appropriate.
5. Use it before demos, high-risk changes, and anything involving sensitive information.

You're done for the day. Tomorrow: teaching another developer what you built.

::: takeaway
The goal is not maximum AI usage. The goal is better engineering judgment, with AI used where it improves the work.
:::
