---
day: 35
title: 'Hand off context between sessions'
estimatedMinutes: 10
focus: 'Context'
---

Claude sessions get long. Context windows fill up. Agents restart. A good handoff note keeps the next session from rediscovering the same facts or repeating the same mistakes. This is immediately useful when a task spans days, branches, or debugging sessions and you need the next start to be accurate.

Today you will write a context handoff for future-you or a fresh Claude session.

1. Open a recent Claude-assisted task, branch, debugging note, or tool you built.
2. Ask Claude to create a handoff note.

::: prompt Paste this prompt and hit Enter
Create a context handoff note for the next Claude coding session.

Current work:

[paste task, branch notes, or rough status]

Write:

- Goal
- Current state
- Files or areas involved
- Decisions already made
- Commands or tests already run
- Known risks or open questions
- What not to change
- Best next step

Keep it factual. Do not invent progress.
:::

3. Correct anything that sounds more certain than the evidence supports.
4. Ask for the shortest useful version.

::: followup Follow up with this
Compress this into a handoff note I could paste at the start of a new Claude Code or claude.ai session. Keep only what would prevent wasted time or mistakes.
:::

5. Save it somewhere useful if the task will continue.

You're done for the day. Tomorrow: comparing models without guessing which one is better.

::: takeaway
A handoff note turns messy session history into reusable context: goal, state, decisions, verification, risks, and next step.
:::
