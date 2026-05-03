Weak test data creates weak testing. QA often needs users, accounts, permissions, feature flags, empty states, edge values, and realistic messy data. A test data matrix helps you choose meaningful coverage instead of relying on whichever account happens to be available, but realistic should not mean copied from production.

Today you will ask Claude to design a test data matrix.

1. Pick a feature.

::: prompt Paste this prompt and hit Enter
Design a test data matrix for [feature].

Include:

- User roles and permissions
- Account states
- Empty, single, many, and max-like data states
- Invalid or edge values
- Synthetic or anonymized values for names, emails, free text, and identifiers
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

3. Ask Claude to remove unsafe data assumptions.

::: followup Follow up with this
Review this matrix for privacy and data-safety risk. Replace production-like customer data, private identifiers, and sensitive free-text examples with safe synthetic fixtures while preserving the test value.
:::

4. Save the matrix in `test-data/`.
5. Ask what should be automated.

::: followup Follow up with this
Which of these data states should become stable automated fixtures for Playwright, and which should stay manual or exploratory?
:::

You're done for the day. Tomorrow: using Claude for accessibility checks.

::: takeaway
Good test data makes both manual testing and automation more meaningful.
:::
