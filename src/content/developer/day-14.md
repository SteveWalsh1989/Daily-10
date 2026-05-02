---
day: 14
title: 'Slice the task before editing'
estimatedMinutes: 10
focus: 'Context'
---

Developers often ask Claude to work on a problem before they have defined the slice. That creates sprawling diffs and vague plans. Getting the slice right first reduces review cost because the agent can explain what matters, what can be ignored, and where the first safe change should land.

Today you will practice asking Claude to identify the smallest useful set of files before it writes code.

1. Pick a small issue or improvement in your repo.
2. Open Claude Code in the repo.

::: prompt Paste this in Claude Code
I want to work on this task:

[describe the task or paste the issue]

Do not edit files yet. First, identify the smallest slice of the repo you need to inspect. For each file or directory, explain why it matters. Then tell me what you can ignore.
:::

3. Review the file list. If it includes too much, push back.

::: followup Follow up with this
That scope is too broad. Narrow it to the fewest files needed to make a safe first change. Separate "must inspect" from "only inspect if needed."
:::

4. Let it inspect the agreed files.
5. Ask for a plan that names exactly which files would change.

::: followup Follow up with this
Based on that slice, propose the smallest safe implementation plan. List the files you would edit and the verification command you would run. Do not edit yet.
:::

6. Stop there. Today is about scoping, not implementation.

You're done for the day. Tomorrow: turning a messy issue into a reproduction.

::: takeaway
Before Claude edits code, make it name the slice. Tight scope is one of the best controls you have.
:::
