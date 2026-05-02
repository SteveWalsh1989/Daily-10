---
title: 'Slice the task and make one tiny edit'
estimatedMinutes: 10
focus: 'Implementation'
---

Today you move from setup to a real local edit, but the slice comes first. The safest Claude Code loop is inspect, plan, approve, edit, diff, verify. If Claude has to name the smallest useful slice before it writes code, you get a branch you can explain instead of a diff that sprawls.

Keep the task deliberately boring. The win is not the edit itself. The win is practicing control on a change small enough that every line is reviewable.

1. Open Claude Code in the repo from Day 0.
2. Give it a tiny task and require the slice first.

::: prompt Paste this in Claude Code
I want to make this small improvement:

[small docs, test-name, copy, or low-risk cleanup task]

Use this workflow:

1. Identify the smallest slice of the repo you need to inspect.
2. Separate "must inspect" from "only inspect if needed."
3. Explain the smallest implementation plan.
4. Wait for my approval before editing.
5. Make the edit.
6. Show me the diff in plain language.
7. Run the smallest relevant verification command.

Start with inspection scope and the plan only.
:::

3. Read the slice. If it names too many files, narrow it before approving.

::: followup Follow up with this
That scope is too broad. Narrow it to the fewest files needed to make a safe first change. Tell me what you can ignore.
:::

4. Let it make the edit only if the plan is small and reversible.
5. Ask what changed and how to prove it.

::: followup Follow up with this
Before we call this done, tell me exactly what changed, why it is low-risk, how I would revert it, and what command or manual check proves it still works.
:::

6. Decide whether to keep or discard the change.

You're done for the day. Tomorrow: using your first reusable developer skill.

::: takeaway
Make Claude name the slice before it edits. Tight scope plus the inspect-plan-approve-edit-diff-verify loop is one of the strongest controls you have over the branch.
:::
