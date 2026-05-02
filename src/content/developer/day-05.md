---
day: 5
title: 'Research before choosing an approach'
estimatedMinutes: 10
focus: 'Context'
---

When you ask Claude for an implementation too early, it tends to fill gaps with plausible defaults. That is risky when you are choosing between patterns, libraries, or framework APIs because the first confident answer may not fit your repo. Researching the options first helps you see tradeoffs before code starts to harden around one path.

Today you will ask Claude to map the decision space first, then recommend an approach that is simpler to maintain and easier to defend in review.

1. Pick a small technical decision in your repo. Good examples: form validation, state persistence, route guards, markdown parsing, date handling, or test setup.
2. Open two browser tabs.

::: tab Tab 1

::: prompt Paste this prompt and hit Enter
I need to add [feature] to a [language and framework] app. What approach should I use? Give me the implementation plan. Do not ask follow-up questions.
:::

3. Do not read the output yet. Switch to Tab 2.

::: tab Tab 2

::: prompt Paste this prompt and hit Enter
I need to add [feature] to a [language and framework] app. Before recommending an approach, help me research the decision.

Compare:

- The common framework-native approach
- A small library approach
- A custom implementation

For each one, cover maintainability, testability, bundle/runtime cost, and how easy it is for another developer to understand. Then recommend the simplest approach that is likely to hold up.
:::

::: followup Follow up with this
Now turn that recommendation into a short implementation plan for my repo. Include what files you would inspect before editing anything.
:::

4. Compare both plans.
5. Decide which one you would actually trust more in a code review.

You're done for the day. Tomorrow: checking Claude's work when you are outside your comfort zone.

::: takeaway
Ask Claude to investigate the options before it recommends one. Better decisions come from grounded tradeoffs, not confident guesses.
:::
