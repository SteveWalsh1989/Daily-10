---
day: 14
title: 'Add inbox review to the sweep'
estimatedMinutes: 10
focus: 'Communication'
---

Many PM follow-ups live in email, Slack, Teams, Linear, Jira, or docs comments. Today you will add a lightweight communication sweep without giving Claude more access than your company allows. This is useful because scattered asks, risks, and customer signals can become tracked work instead of background anxiety.

1. Choose one channel you are allowed to use with Claude. If connectors are not approved, paste a sanitized summary.
2. Open your PM operating folder.

::: prompt Paste this prompt and hit Enter
Review this communication context from the past 24-48 hours:

[paste sanitized email, Slack, ticket, or docs-comment summary]

Identify:

- Messages that need a response
- Decisions or asks I owe someone
- Product risks or customer signals
- Anything that should be added to open-loops.md

Do not draft replies yet. First show me the list.
:::

3. Review the list.
4. Add the useful items to the evening sweep.

::: followup Follow up with this
Update my "wrap up my day" routine so it includes a communication sweep. If you cannot access a channel directly, ask me to paste a summary. Add useful follow-ups to open-loops.md and important context to today's daily note.
:::

5. Try the updated wrap-up flow.

You're done for the day. Next week: teaching Claude who your stakeholders are.

::: takeaway
Communication review is most useful when it turns scattered asks into tracked follow-ups and product context.
:::
