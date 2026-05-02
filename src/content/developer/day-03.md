---
day: 3
title: 'Define good before asking for code'
estimatedMinutes: 8
focus: 'Foundations'
---

This week is about getting better software work out of Claude than you get from a quick, vague prompt. Today starts with a simple move: ask Claude to define the quality bar before it writes code. That forces the model to name constraints, edge cases, and standards before you are looking at an implementation that sounds convincing.

You will compare a direct coding request against the same request after Claude has named what a strong solution should do.

1. Open claude.ai in two browser tabs. Use the same model in both tabs so you are comparing prompt quality, not model strength.

::: tab Tab 1

::: prompt Paste this prompt and hit Enter
I'm a [your job title] working in a [language and framework] codebase. Write a helper function that validates whether a user can access a project. The inputs are a user object, a project object, and a list of roles. Do not ask follow-up questions.
:::

2. Do not read the output yet. Switch to the second tab.

::: tab Tab 2

::: prompt Paste this prompt and hit Enter
I'm a [your job title] working in a [language and framework] codebase. Before writing code, define what a high-quality helper function for checking whether a user can access a project should handle. Cover correctness, naming, edge cases, testability, and readability.
:::

::: followup Follow up with this
Now write the helper function using that quality bar. Keep the implementation small and explain any assumptions you made.
:::

3. Read both outputs side by side.
4. Notice what changed. The second answer should usually have clearer assumptions, better naming, and fewer hidden edge cases.
5. Save the quality-bar part of the better answer somewhere. You will reuse this move often.

You're done for the day. Tomorrow: giving Claude the context it needs before it guesses.

::: takeaway
Make Claude state the quality bar before it writes the code. You get clearer assumptions, better edge-case coverage, and a result that is easier to review.
:::

::: bonus Take this further
Run the same exercise on a real small helper from your repo. Ask Claude to critique the existing version against the quality bar before it suggests changes.
:::
