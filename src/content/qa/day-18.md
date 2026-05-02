---
day: 18
title: 'Design better test data'
estimatedMinutes: 10
focus: 'Testing & Debugging'
---

Weak test data creates weak testing. QA often needs users, accounts, permissions, feature flags, empty states, edge values, and realistic messy data. A test data matrix helps you choose meaningful coverage instead of relying on whichever account happens to be available.

Today you will ask Claude to design a test data matrix.

1. Pick a feature.

::: prompt Paste this prompt and hit Enter
Design a test data matrix for [feature].

Include:

- User roles and permissions
- Account states
- Empty, single, many, and max-like data states
- Invalid or edge values
- Localization or formatting cases
- Feature flag states
- Payment/subscription states if relevant
- Data setup notes for manual and Playwright tests

Mark which data combinations are must-have versus nice-to-have.
:::

2. Add your product constraints.

::: followup Follow up with this
Given these constraints, reduce the matrix to the smallest useful set:

[paste constraints, environment limits, or data setup limitations]
:::

3. Save the matrix in `test-data/`.
4. Ask what should be automated.

::: followup Follow up with this
Which of these data states should become stable automated fixtures for Playwright, and which should stay manual or exploratory?
:::

You're done for the day. Tomorrow: using Claude for accessibility checks.

::: takeaway
Good test data makes both manual testing and automation more meaningful.
:::
