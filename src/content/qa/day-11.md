---
day: 11
title: 'Use Playwright traces as evidence'
estimatedMinutes: 10
focus: 'Testing & Debugging'
---

Playwright traces are one of the most useful artifacts in QA automation. They show actions, snapshots, network calls, console logs, and timing around a failure. Traces are valuable because they move the conversation from "the test failed" to inspectable evidence about what happened.

Today you will learn to use a trace as evidence.

1. Run a Playwright test with trace enabled, or use an existing failing trace.
2. If you have command access, ask Claude for the right command first.

::: prompt Paste this in Claude Code
Show me how to run the relevant Playwright test with trace capture enabled in this repo. Do not edit files. Explain where the trace will be saved and how to open it.
:::

3. Open the trace viewer.
4. Describe or screenshot the relevant failure.

::: followup Follow up with this
Here is what I see in the Playwright trace:

[paste description or screenshot context]

Help me interpret it. Is the likely issue in the app, the test locator, test data, timing, network behavior, or environment setup? Separate evidence from guesses.
:::

5. Add the trace summary to your bug report or automation note.

You're done for the day. Tomorrow: choosing stable locators.

::: takeaway
Playwright traces turn flaky or confusing failures into evidence you can inspect and share.
:::
