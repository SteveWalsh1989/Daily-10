---
day: 20
title: 'Test below the UI'
estimatedMinutes: 10
focus: 'Testing & Debugging'
---

Some bugs are easier to find below the UI: API responses, network failures, permissions, validation errors, and state transitions. Playwright can observe network behavior, and API tools can test endpoints directly. This is useful because a UI can look fine while the data, auth, or error handling underneath is wrong.

Today you will plan one below-the-UI check.

1. Pick a UI flow that depends on an API or network request.

::: prompt Paste this prompt and hit Enter
I am testing [flow]. It depends on API or network behavior.

Help me identify below-the-UI checks:

- Important requests and responses
- Error states the UI should handle
- Permission or auth failures
- Slow or failed network behavior
- Data validation cases
- What can be observed in Playwright
- What should be tested with an API tool instead
  :::

2. If you have a network log or endpoint details, paste safe excerpts.

::: followup Follow up with this
Given this network/API context, write one focused test idea and one bug risk:

[paste safe request/response details]
:::

3. Save the check in your test plan.

You're done for the day. Tomorrow: deciding what QA work to automate.

::: takeaway
UI checks are not enough. Some quality risks only become clear when you inspect the data and network behavior underneath.
:::
