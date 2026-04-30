---
day: 7
title: 'Make one tiny local edit'
estimatedMinutes: 10
focus: 'Repo'
---

Today you move from "AI gives advice" to "AI changes a file." Keep the task deliberately small. The goal is not to ship something impressive. The goal is to feel the workflow: ask, review, allow, inspect, verify.

Use a scratch repo or branch. Avoid sensitive code until the process feels boring.

1. Open your local AI coding tool in the repo from Day 0.
2. Ask it to make a harmless documentation or copy edit.

::: prompt Paste this in the local coding tool
Make one tiny, low-risk improvement in this repo.

Rules:

- Inspect first and tell me what file you plan to edit.
- Prefer documentation, comments, copy, or a test name.
- Do not change behavior.
- Do not edit more than one file.
- Show me the diff before you consider the task complete.
  :::

3. Review the plan before allowing edits.
4. Let it make the edit.
5. Ask it to show the diff in plain language.

::: followup Follow up with this
Explain the diff you made. What changed, why is it low-risk, and how would I revert it if I wanted to?
:::

6. Run the relevant verification command if the repo has one. If it is only a docs edit, a formatting check is enough.
7. Decide whether to keep or discard the change.

You're done for the day. Next week, you will build a repo context file so the AI starts every task with better local knowledge.

::: takeaway
The first local edit should be boring. You are learning the review loop, not proving the tool can do something big.
:::
