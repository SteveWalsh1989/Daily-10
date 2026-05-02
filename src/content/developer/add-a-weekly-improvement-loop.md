---
title: 'Add a weekly improvement loop'
estimatedMinutes: 10
focus: 'Delivery'
---

Your Claude workflow will get stale if it only changes when you remember to improve it. Today you will add a lightweight weekly loop that suggests one improvement based on how you actually worked. The goal is to improve from real friction, not from abstract process ideas.

Keep this modest. One useful improvement beats ten vague ideas.

1. Open the repo or notes folder where your Claude instructions, memory notes, slash commands, and skills live.

::: prompt Paste this in Claude Code
Add a weekly improvement workflow to my Claude coding instructions.

When I ask for a weekly improvement review, do this:

1. Review recent PR notes, debugging notes, reusable prompts, skills, `CLAUDE.md`, and `MEMORY.md` notes that are available in this folder.
2. Identify one workflow that is stale, repetitive, confusing, or not strict enough.
3. Recommend one concrete improvement.
4. Explain why it matters.
5. Wait for my approval before editing anything.

First show me the exact instruction you would add. Do not edit yet.
:::

2. Review the instruction. Make sure it waits for approval before changing files.
3. Save it.
4. Try it immediately.

::: followup Follow up with this
Run the weekly improvement review now. Recommend one improvement only.
:::

5. Accept, reject, or refine the recommendation.

You're done for the day. Tomorrow: handing off context between sessions.

::: takeaway
Let the workflow improve from real usage, but keep human approval in front of rule changes.
:::
