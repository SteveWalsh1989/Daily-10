---
day: 10
title: 'Turn findings into bug reports'
estimatedMinutes: 10
focus: 'Testing & Debugging'
---

Raw QA notes are often messy. Claude can help turn them into clear bug reports without inventing facts. The value is preserving what you observed while making the report easier for a developer to reproduce and act on.

Today you will convert rough findings into one strong report.

1. Run a short test session or use existing notes.
2. Paste the raw notes into Claude.

::: prompt Paste this prompt and hit Enter
Turn these raw QA notes into actionable bug reports.

Raw notes:
[paste notes, screenshots descriptions, logs, URLs, environment, and steps]

Rules:

- Do not invent missing facts.
- Separate confirmed behavior from guesses.
- If steps are unclear, ask me questions.
- Write a concise title, environment, steps to reproduce, expected behavior, actual behavior, evidence, severity suggestion, and developer notes.
  :::

3. Review the report.
4. Ask Claude what evidence is missing.

::: followup Follow up with this
What evidence would make this bug easier for a developer to reproduce and fix? Tell me whether I should attach a screenshot, video, console log, network log, or Playwright trace.
:::

5. Add the missing evidence if you can.

You're done for the day. Tomorrow: using Playwright traces to debug failures.

::: takeaway
Claude can clean up rough findings, but it must not fill in facts you did not observe.
:::
