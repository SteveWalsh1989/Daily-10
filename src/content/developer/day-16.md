---
day: 16
title: 'Write the failing test first'
estimatedMinutes: 10
focus: 'Implementation'
---

Claude is much more useful when it has a target. For bug fixes, the target is often a failing test that captures the behavior you want. Writing the test first turns the conversation from "try a fix" into "prove this behavior changes and nothing nearby regresses."

Today you will ask Claude to propose the test before the implementation, so the fix has a concrete guardrail before production code changes.

1. Use the reproduction from yesterday or pick a small behavior in your repo.
2. Open Claude Code.

::: prompt Paste this in Claude Code
I want to fix this behavior:

[paste the reproduction or expected behavior]

Do not implement the fix yet. Inspect the existing test patterns and propose the smallest failing test that would prove the bug exists. Tell me which test file should change and why.
:::

3. Review the proposed test. Make sure it tests behavior, not implementation details.
4. Let it add only the test.

::: followup Follow up with this
Add only the failing test. Do not change production code. Then run the relevant test command and show me the failure.
:::

5. If the test passes unexpectedly, ask why. The test may be wrong, or the bug may not be reproducible.
6. Stop once you have a meaningful red test.

You're done for the day. Tomorrow: making the smallest fix that turns the test green.

::: takeaway
A failing test gives Claude a precise target and gives you a guardrail against accidental behavior changes.
:::
