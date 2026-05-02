---
day: 38
title: 'Know when not to reach for Claude'
estimatedMinutes: 10
focus: 'Quality'
---

A mature Claude workflow includes restraint. Some tasks should be done manually, discussed with a human, or handled with Claude only as a coach. Stop rules protect sensitive work, high-risk changes, and the learning moments where doing the work yourself matters.

Today you will define your own stop rules so Claude usage improves your judgment instead of becoming a reflex.

1. Pick three tasks: one low-risk, one ambiguous, and one sensitive or high-stakes.
2. Ask Claude to classify whether it belongs in the workflow.

::: prompt Paste this prompt and hit Enter
Classify these tasks by how I should use Claude:

[tasks]

Use these categories:

- Use Claude directly
- Use Claude as a coach or reviewer only
- Do the work manually first, then use Claude to improve clarity
- Do not use Claude for this task
- Ask a human before using Claude

For each task, explain the reason. Consider privacy, secrets, customer data, production risk, learning value, unclear requirements, and whether a human conversation would be faster.
:::

3. Turn the result into personal stop rules.

::: followup Follow up with this
Turn this into a short "when not to use Claude" checklist for my developer workflow. Keep it practical and strict.
:::

4. Save the checklist in your notes or repo instructions if appropriate.
5. Use it before demos, high-risk changes, and anything involving sensitive information.

You're done for the day. Tomorrow: teaching another developer what you built.

::: takeaway
The goal is not maximum Claude usage. The goal is better engineering judgment, with Claude used where it improves the work.
:::
