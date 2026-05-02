---
day: 8
title: 'Create a QA operating folder'
estimatedMinutes: 10
focus: 'Context'
---

Today you will create a folder where Claude can keep test context, bug patterns, charters, automation notes, and release risks. This is not a replacement for your test management tool. It is a working notebook that helps Claude remember product behavior and risk patterns across QA sessions.

1. Open your local Claude workspace in a safe folder.
2. Ask it to create a QA structure.

::: prompt Paste this in your local Claude workspace
Set up this folder as my QA operating folder with these directories:

- product-context/
- test-charters/
- bug-reports/
- automation/
- playwright-notes/
- release-risks/
- daily-notes/
- test-data/

Before creating anything, explain what each folder is for. Then ask me three questions that would help you create useful starter notes.
:::

3. Answer the questions.
4. Let Claude create the structure.
5. Ask for a summary.

::: followup Follow up with this
Summarize what you created and tell me what context would make this folder immediately useful for QA work.
:::

You're done for the day. Tomorrow: creating an exploratory test charter.

::: takeaway
A QA operating folder gives Claude stable context about product behavior, risks, automation, and release confidence.
:::
