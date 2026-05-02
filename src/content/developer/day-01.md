---
day: 1
title: 'Choose the right model for the job'
estimatedMinutes: 10
focus: 'Tools'
---

The best model is not always the biggest one. Stronger models can reason through ambiguity, but they are often slower, more expensive, and more likely to over-plan simple work. A practical selection rule helps you spend model effort where it improves the result, instead of defaulting to the most powerful option for every task.

Today you will create a simple model-selection rule for developer tasks so you can move faster on routine work and escalate only when risk or ambiguity justifies it.

1. Open claude.ai and look at the model selector. Note which Claude models your plan gives you (typically Haiku, Sonnet, and — depending on plan — Opus). You do not need to understand every benchmark.

::: screenshot shared/claude-ai/model-selector

2. Ask for a practical guide.

::: prompt Paste this prompt and hit Enter
I want to choose the right Claude model for developer work.

My available model options are:

[Claude model names from your plan]

Help me build a practical model-selection guide for these task types:

- Quick explanation or summary
- Naming, comments, or copy cleanup
- Small test generation
- Routine implementation in familiar code
- Debugging an unfamiliar failure
- Architecture or library tradeoff
- Security, auth, payments, migrations, data loss, or production risk
- Large refactor or broad branch review

For each task type, recommend fast, balanced, or strongest/deep-reasoning model. Explain the tradeoff in plain language.
:::

3. Reduce the answer to a rule you can actually remember.

::: followup Follow up with this
Turn this into five short rules I can keep in my Claude coding notes. Include when to escalate to a stronger model and when to de-escalate back to a faster one.
:::

4. Save the rules near your program notes from Day 0.
5. Use these rules for the rest of the track. Do not default to the strongest model just because it exists.

You're done for the day. Tomorrow: choosing the right surface for the task.

::: takeaway
Use the cheapest, fastest model that can reliably do the job. Escalate for risk, ambiguity, and unfamiliar code, then de-escalate once the path is clear.
:::
