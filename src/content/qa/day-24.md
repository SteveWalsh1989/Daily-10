---
day: 24
title: 'Improve from failure evidence'
estimatedMinutes: 10
focus: 'Delivery'
---

QA workflows improve through failures. Today you will use a real failure, trace, or confusing result to make the workflow better. This keeps improvements grounded in actual evidence rather than adding complexity because it sounds useful.

1. Run the workflow from yesterday.
2. Collect output, screenshots, traces, or notes.
3. Ask Claude to review the evidence.

::: prompt Paste this prompt and hit Enter
Here is the output from my QA workflow:

[paste output and evidence]

Review it critically:

- What evidence is useful?
- What is missing?
- What could create false confidence?
- What might be flaky?
- What would make the result easier to act on?

Recommend one improvement only.
:::

4. Apply the highest-value improvement.

::: followup Follow up with this
Update the workflow with that one improvement. Keep the scope tight and rerun the targeted check.
:::

5. Save what changed in `playwright-notes/` or `automation/`.

You're done for the day. Tomorrow: drafting QA feedback and bug comments in your voice.

::: takeaway
Use failure evidence to improve the workflow. Do not add complexity without a real failure or real confusion.
:::
