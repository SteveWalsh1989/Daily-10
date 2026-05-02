---
day: 23
title: 'Debug with hypotheses'
estimatedMinutes: 10
focus: 'Implementation'
---

When something breaks, Claude can generate many possible fixes. That is not always helpful. Better debugging starts with hypotheses and evidence. This keeps you from accepting the first plausible patch and helps you learn what signal actually explains the failure.

Today you will ask Claude to explain what could be happening before it edits anything, so any fix plan is grounded in evidence rather than guesses.

1. Pick a bug, failing test, console error, or log line.
2. Open Claude Code.

::: prompt Paste this in Claude Code
I am debugging this problem:

[paste error, failing test, log, or symptom]

Do not suggest code changes yet. Build a ranked hypothesis list.

For each hypothesis, include:

- Why it could explain the symptom
- What evidence would confirm it
- What evidence would rule it out
- The smallest command, log, or file inspection to check it
  :::

3. Pick the top hypothesis and run the smallest check.

::: followup Follow up with this
Let's test hypothesis 1 only. Tell me the smallest thing to inspect or run. Do not edit files.
:::

4. Paste back the result.
5. Continue until one hypothesis is clearly supported.
6. Only then ask for a fix plan.

::: followup Follow up with this
Based on the evidence, propose the smallest fix plan. Separate confirmed facts from assumptions.
:::

You're done for the day. Tomorrow: turning debugging notes into durable knowledge.

::: takeaway
Debugging with Claude works best when you make it gather evidence for a hypothesis before it reaches for a fix.
:::
