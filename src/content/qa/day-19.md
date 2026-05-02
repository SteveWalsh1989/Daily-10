---
day: 19
title: 'Add accessibility to your QA pass'
estimatedMinutes: 10
focus: 'Quality'
---

Accessibility should not be an afterthought. QA can catch many issues early by checking keyboard flow, labels, focus order, contrast, and screen-reader-friendly names. A small repeatable pass is useful because it brings accessibility into normal QA work instead of leaving it for late specialist review.

Today you will build an accessibility mini-check.

1. Pick a page or flow.
2. Ask Claude for a practical checklist.

::: prompt Paste this prompt and hit Enter
Create a practical accessibility QA checklist for [page or flow].

Focus on checks a QA tester can run without being an accessibility specialist:

- Keyboard navigation
- Focus visibility and order
- Form labels and errors
- Button/link names
- Modal or dropdown behavior
- Color contrast signals
- Screen-reader-friendly page structure
- What Playwright can help check
  :::

3. If you have Playwright, ask for automation candidates.

::: followup Follow up with this
Which of these checks can be supported with Playwright, and which should remain manual? Suggest one small Playwright accessibility smoke check.
:::

4. Run one manual keyboard pass and record findings.

::: followup Follow up with this
Turn these accessibility findings into clear bug reports or follow-up notes:

[paste findings]
:::

You're done for the day. Tomorrow: adding API or network checks.

::: takeaway
QA accessibility checks become easier when they are concrete, repeatable, and split between manual observation and automation support.
:::
