---
title: 'Write the failing test first'
estimatedMinutes: 10
focus: 'Implementation'
---

Claude is more useful when the target is precise. For a bug fix, that target is often a failing test that captures the behavior you want. Without it, Claude can produce a fix that looks reasonable but does not prove the right thing changed.

Today you will ask for the test before the implementation, giving the fix a guardrail before production code changes.

1. Use the reproduction and edge-case list from earlier this week, or pick a small behavior in your repo.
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
A failing test gives Claude a target and gives you proof that the fix changes the behavior you care about.
:::
