---
day: 21
title: 'Choose what QA should automate'
estimatedMinutes: 10
focus: 'Delivery'
---

Not every test should be automated. Some checks are repetitive and stable. Some require human judgment, curiosity, or visual assessment. Claude can help you separate them. The value is building automation where it improves confidence while keeping human attention on risk analysis, accessibility, exploration, and communication.

1. Open your QA operating folder.

::: prompt Paste this in your local Claude workspace
Based on my QA notes, bug reports, release risks, test charters, and Playwright notes, suggest two lists:

1. Automation candidates - repetitive, stable checks where automation would improve release confidence.

2. Coaching/practice areas - QA skills where getting better matters more than automating the task, such as exploratory testing, accessibility judgment, bug communication, or risk analysis.

For each idea, include:

- Value
- Flake or maintenance risk
- Needed context
- Simplest first version
- Whether Playwright is a good fit
  :::

2. Pick one automation candidate and one coaching area.

::: followup Follow up with this
For my top picks, what would you need from me before building or practicing them?
:::

3. Save the list.

::: followup Follow up with this
Save this as automation/qa-claude-backlog.md with columns for idea, type, value, risk, context needed, and first version.
:::

You're done for the day. Next week: building and improving one QA workflow.

::: takeaway
Automate stable repetition. Keep human attention on exploratory judgment, accessibility, risk, and communication.
:::
