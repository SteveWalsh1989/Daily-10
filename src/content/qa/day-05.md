---
day: 5
title: 'Teach your bug-reporting standard'
estimatedMinutes: 10
focus: 'Quality'
---

A good bug report saves time. A bad one creates back-and-forth. Today you will teach Claude what a strong report looks like in your team. This is useful because Claude can then turn rough findings into reports that developers can reproduce, evaluate, and fix with less clarification.

1. Gather two or three bug reports you consider useful. Remove sensitive details.
2. Paste them into Claude.

::: prompt Paste this prompt and hit Enter
Here are examples of bug reports I think are strong. Extract the standard they imply.

Look for:

- Title quality
- Environment detail
- Steps to reproduce
- Expected versus actual behavior
- Evidence such as screenshots, videos, logs, or traces
- Severity and priority language
- Notes for developers

Example 1:
[paste report]

Example 2:
[paste report]

Example 3:
[paste report]
:::

3. Correct the extracted standard.
4. Turn it into a template.

::: followup Follow up with this
Turn this into a bug-report template I can reuse. Include placeholders and guidance for when to attach a Playwright trace, screenshot, console log, or network log.
:::

5. Save the template.

You're done for the day. Tomorrow: setting up a local QA automation workspace.

::: takeaway
Examples teach Claude your team's reporting standard so it can help turn messy findings into actionable bugs.
:::
