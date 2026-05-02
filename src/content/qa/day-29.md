---
day: 29
title: 'Prepare a QA demo'
estimatedMinutes: 10
focus: 'Delivery'
---

Tomorrow you wrap the program. Today you will prepare a safe demo that shows how Claude improves QA work without exposing sensitive product data. The value is showing evidence, risk thinking, and boundaries clearly rather than relying on private logs or product details.

1. Choose what to demo: risk-based test planning, bug report cleanup, Playwright trace diagnosis, locator improvement, release-risk tracking, or your QA utility.
2. Ask Claude to help choose.

::: prompt Paste this prompt and hit Enter
I need to demo my Claude-assisted QA workflow safely.

Options I could show:
[list options]

Recommend the strongest demo based on clarity, safety, QA credibility, and whether it shows evidence rather than just output.
:::

3. Sanitize the demo.

::: followup Follow up with this
List every detail I should anonymize or replace before demoing: customer data, URLs, screenshots, account names, bug IDs, logs, API payloads, and internal release names. Suggest safe replacements.
:::

4. Draft the talk track.

::: followup Follow up with this
Draft a short talk track:

- The QA problem
- How Claude helped
- What evidence was collected
- Where human judgment stayed in the loop
- What boundaries I keep
  :::

5. Rehearse once.

You're done for the day. Tomorrow: mapping your next 30 days.

::: takeaway
A strong Claude-assisted QA demo shows evidence, judgment, and release-risk thinking, not just generated text.
:::
