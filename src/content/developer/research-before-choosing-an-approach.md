---
title: 'Research before choosing an approach'
estimatedMinutes: 10
focus: 'Context'
---

When you ask Claude for an implementation too early, it fills gaps with plausible defaults. That is risky when you are choosing between patterns, libraries, or framework APIs. A confident first answer can push you toward a path your repo does not want, or toward an API that changed since the model learned it.

Today you will make Claude map the options before it recommends one. You leave with a decision you can defend in review, not just a plan that sounds complete.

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

If your recommendation depends on a specific framework, package, or API, name the version or documentation assumption you are making and tell me what I should verify against official docs or this repo before implementing.
:::

::: followup Follow up with this
Now turn that recommendation into a short implementation plan for my repo. Include what files you would inspect before editing anything.
:::

4. Compare both plans.
5. Check any framework or package claim that would be expensive to unwind if it were wrong. Prefer official docs, repo source, or existing local patterns over model memory.
6. Decide which plan you would actually trust more in a code review.

You're done for the day. Tomorrow: checking Claude's work when you are outside your comfort zone.

::: takeaway
Ask for the tradeoffs before the plan, and verify claims that depend on current APIs. You are less likely to inherit a confident choice that does not fit the repo.
:::
