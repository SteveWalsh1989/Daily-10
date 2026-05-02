---
day: 17
title: 'Make the narrow fix'
estimatedMinutes: 10
focus: 'Implementation'
---

Yesterday you asked for a failing test. Today you will ask for the smallest production change that makes it pass. This is where discipline matters: Claude can turn a targeted fix into cleanup, redesign, or a broader refactor that hides the behavior change.

Keep the test as the boundary. If the test does not require the cleanup, do not let the cleanup ride along.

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
Use the failing test as the boundary. The best fix is usually the smallest change that explains the observed behavior.
:::
