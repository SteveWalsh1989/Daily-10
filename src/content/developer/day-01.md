---
day: 1
title: 'Choose the right model for the job'
estimatedMinutes: 10
focus: 'Tools'
---

The strongest model is not automatically the right model. Stronger models help with ambiguity and risk, but they can also slow you down or overthink routine work. A simple selection rule saves you from using expensive reasoning where a fast answer is enough.

Today you will write that rule for your own developer tasks. By the end, you should know when to move quickly and when a task deserves a stronger model.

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
Use the fastest model you can still trust. Escalate when risk, ambiguity, or unfamiliar code demands it; step back down once the path is clear.
:::
