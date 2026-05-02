---
day: 25
title: 'Generate edge cases before tests'
estimatedMinutes: 10
focus: 'Implementation'
---

Developers often write the obvious test and miss the boundary case. Claude is useful here because it can quickly list the awkward inputs, states, and sequencing problems you may not have considered. The immediate value is better test selection: you can choose the highest-risk cases before spending time generating code.

Today you will ask for edge cases before asking for test code, so the test set is intentional rather than just broad.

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

5. If you are in a repo, ask Claude to implement one test from that set.

::: followup Follow up with this
Add the highest-value test only, matching the existing test style. Do not change production code.
:::

You're done for the day. Tomorrow: capturing technical decisions.

::: takeaway
Ask for edge cases before test code. The value is in choosing what deserves a test, not generating the most tests.
:::
