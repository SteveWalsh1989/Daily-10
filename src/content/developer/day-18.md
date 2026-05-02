---
day: 18
title: 'Refactor with guardrails'
estimatedMinutes: 10
focus: 'Implementation'
---

Claude is good at refactoring, but it is also good at changing behavior while calling it cleanup. Guardrails matter because a refactor is only valuable when the behavior stays explainably the same and the diff becomes easier to maintain.

Today you will set those guardrails before asking for a refactor. Pick a small file with duplication, unclear names, or a function that has grown too large.

1. Open Claude Code in your repo.
2. Ask for a refactor plan only.

::: prompt Paste this in Claude Code
I want to refactor [file or function].

Do not edit yet. First:

- Explain what behavior must stay exactly the same
- Identify the smallest refactor that improves readability
- List what tests or checks protect this behavior
- Tell me what you will not change
  :::

3. Review the plan. Make it smaller if needed.

::: followup Follow up with this
Make the refactor smaller. Limit it to naming, extraction, or local control-flow cleanup. Do not introduce a new abstraction unless the existing code already points to one.
:::

4. Let it edit.
5. Ask it to verify and explain the diff.

::: followup Follow up with this
Run the relevant verification. Then explain the diff in terms of behavior-preserving changes only.
:::

6. Read the diff yourself. If you cannot explain it, it is not ready.

You're done for the day. Tomorrow: reviewing commands before you let the agent run them.

::: takeaway
A refactor prompt should name what must not change as clearly as what should improve.
:::
