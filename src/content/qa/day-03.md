---
day: 3
title: 'Research common failure modes'
estimatedMinutes: 10
focus: 'Context'
---

Before testing a feature, it helps to know how similar features usually fail. Claude can surface common defect patterns, accessibility risks, data issues, and cross-browser gotchas. This gives your test plan sharper targets before you start from a blank checklist.

Today you will research failure modes before writing a test plan.

1. Pick a feature you test often: login, checkout, search, upload, permissions, onboarding, or reporting.
2. Ask Claude to research risks.

::: prompt Paste this prompt and hit Enter
I'm testing [feature] in a [web/mobile/API] product.

Before writing a test plan, list common failure modes for this kind of feature. Cover:

- Functional defects
- Edge cases
- Data and state problems
- Accessibility risks
- Browser or device differences
- Security or permission issues
- Automation risks if tested with Playwright

Then tell me which risks are most likely to matter for a release.
:::

3. Add any product-specific context.

::: followup Follow up with this
Given this product context, refine the risk list and turn it into a first-pass test strategy:

[paste context]
:::

4. Save the refined risk list.

You're done for the day. Tomorrow: checking Claude's test advice before trusting it.

::: takeaway
Researching common failure modes gives your test plan sharper targets than starting from a blank checklist.
:::
