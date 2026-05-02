---
title: 'Generate edge cases before tests'
estimatedMinutes: 10
focus: 'Implementation'
---

Developers often write the obvious test and miss the boundary case. Claude is useful here because it can list awkward inputs, states, timing issues, and permission cases before you start writing test code.

Today you will use that list to choose a smaller, better test set instead of generating every possible permutation.

1. Pick a function, component, route, or workflow with real behavior.
2. Open a chat with enough context to understand it.

::: prompt Paste this prompt and hit Enter
I want to test this behavior:

[describe behavior or paste code]

Before writing tests, list the edge cases. Group them by:

- Input shape
- User state
- Timing or async behavior
- Permissions or ownership
- Empty, loading, and error states
- Regression risks from nearby code

For each edge case, tell me whether it deserves a unit test, integration/component test, manual check, or no test.
:::

3. Remove cases that are not real for your app.
4. Ask for the smallest test set.

::: followup Follow up with this
Reduce this to the smallest meaningful test set. I want coverage of the highest-risk behavior without testing every permutation.
:::

5. If you are in a repo, choose the highest-value test from that set. Do not implement it yet.

::: followup Follow up with this
Pick the highest-value test only. Tell me which existing test file it belongs in, what behavior it should prove, and what production code must not change yet.
:::

You're done for the day. Tomorrow: writing the failing test first.

::: takeaway
Ask for edge cases before test code. The win is choosing the tests that matter, not generating the most tests.
:::
