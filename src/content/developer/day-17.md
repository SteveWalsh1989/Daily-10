---
day: 17
title: 'Make the narrow fix'
estimatedMinutes: 10
focus: 'Implementation'
---

Yesterday you asked for a failing test. Today you will ask for the smallest production change that makes it pass. This matters because Claude can easily turn a targeted fix into a broader cleanup that hides the actual behavior change.

The discipline is to keep the test as the boundary. Do not let the fix become a refactor, cleanup, or redesign unless the test proves that is necessary.

1. Open the repo with yesterday's failing test.
2. Ask for a constrained implementation.

::: prompt Paste this in Claude Code
We have a failing test for this behavior:

[paste test name or failure summary]

Make the smallest production-code change that makes this test pass.

Rules:

- Do not change the test unless it is clearly wrong.
- Do not refactor unrelated code.
- Keep the public API stable unless the test requires otherwise.
- After editing, run the targeted test first.
  :::

3. Review the diff.
4. If the diff is larger than expected, push back.

::: followup Follow up with this
This diff is larger than I expected. Explain which changes are strictly required for the failing test and which are cleanup. Remove any cleanup that is not required.
:::

5. Once the targeted test passes, run the nearest broader check the repo supports.
6. Ask for a concise explanation you could paste into a PR.

::: followup Follow up with this
Explain the fix in three bullets: root cause, what changed, and how it was verified.
:::

You're done for the day. Tomorrow: refactoring safely.

::: takeaway
Use the failing test as a boundary. The best Claude fix is usually the smallest one that changes the observed behavior.
:::
