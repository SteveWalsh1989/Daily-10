---
day: 16
title: 'Choose the right regression tests'
estimatedMinutes: 10
focus: 'Testing & Debugging'
---

Regression testing is not "test everything again." It is choosing the checks most likely to catch what the change could break. This matters because time-boxed release checks need focused confidence, not maximum test volume.

Today you will build a risk-based regression set.

1. Pick a recent change or upcoming release.

::: prompt Paste this prompt and hit Enter
I need a regression strategy for this change:

[describe change, affected areas, known risks, and release scope]

Create a risk-based regression set:

- Must-run checks
- Targeted exploratory charters
- Playwright tests to run
- Cross-browser or device checks
- Data/state variations
- Checks that are low-value and can be skipped

Explain why each must-run check matters.
:::

2. Review the plan.
3. Ask for a tighter version.

::: followup Follow up with this
Cut this to the smallest responsible regression set for a time-boxed release check. What risk am I accepting by cutting the rest?
:::

4. Save the final set in your release-risk tracker.

You're done for the day. Tomorrow: diagnosing a failing automated test.

::: takeaway
Regression strategy is about focused confidence, not maximum test volume.
:::
