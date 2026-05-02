---
day: 15
title: 'Triage bugs with evidence'
estimatedMinutes: 10
focus: 'Testing & Debugging'
---

Bug triage gets messy when severity, priority, reproducibility, and release risk are mixed together. Claude can help separate them. This is valuable because a cleaner triage note makes the decision easier without pretending priority is purely a QA call.

Today you will use Claude to prepare a bug for triage.

1. Pick one bug report.
2. Paste it into Claude.

::: prompt Paste this prompt and hit Enter
Help me triage this bug report:

[paste bug report]

Separate:

- Confirmed facts
- Missing evidence
- Reproducibility
- User impact
- Severity
- Priority factors
- Release risk
- Questions for Product, Engineering, or Support

Do not decide priority for me. Give me a recommendation with reasoning.
:::

3. Add any missing context.
4. Ask Claude to draft a triage comment.

::: followup Follow up with this
Draft a concise triage comment I can add to the ticket. Include evidence, impact, recommendation, and open questions.
:::

5. Edit before posting.

You're done for the day. Tomorrow: choosing a regression set.

::: takeaway
Good triage separates evidence, impact, severity, priority, and open questions instead of blending them into one opinion.
:::
