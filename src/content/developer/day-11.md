---
day: 11
title: 'Run the local agent loop'
estimatedMinutes: 10
focus: 'Delivery'
---

The safest Claude Code workflow is a loop: inspect, plan, approve, edit, diff, verify. Skipping steps is how small tasks turn into confusing branches. The loop matters because it keeps you in control of the work while still letting Claude handle the mechanical parts once the scope is clear.

Today you will practice the loop without asking for a risky change, so the habit is in place before the tasks get more consequential.

1. Open Claude Code in the safe repo.
2. Give it a tiny task, but require the loop.

::: prompt Paste this in Claude Code
I want to make this small improvement:

[small docs, test-name, copy, or low-risk cleanup task]

Use this workflow:

1. Inspect only the files needed.
2. Explain the smallest plan.
3. Wait for my approval before editing.
4. Make the edit.
5. Show me the diff in plain language.
6. Run the smallest relevant verification command.

Start with inspection and the plan only.
:::

3. Read the plan. If it is too broad, narrow it before approving.
4. Let it make the edit only if the plan is small and reversible.
5. Ask what verification proves the change.

::: followup Follow up with this
Before we call this done, tell me exactly what changed, why it was needed, and what command or manual check proves it still works.
:::

You're done for the day. Tomorrow: making one deliberately tiny local edit.

::: takeaway
The Claude Code loop keeps you in control: inspect, plan, approve, edit, diff, verify.
:::
