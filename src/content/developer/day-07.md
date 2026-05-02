---
day: 7
title: 'Teach your code standards with examples'
estimatedMinutes: 10
focus: 'Quality'
---

Sometimes Claude writes code that works but still feels wrong for the repo. The fastest fix is not a longer prompt full of preferences. It is examples. Good examples turn your team's taste into standards Claude can reuse.

Today you will teach Claude a small slice of that standard so future suggestions need less style cleanup.

1. Pick three examples from your repo that you think are good. Use small files or short excerpts.
2. Open a new chat.

::: prompt Paste this prompt and hit Enter
Here are three examples of code from my repo that I think are good. Read them and extract the standards they imply.

For each standard, be specific. Cover naming, function size, error handling, state shape, test style, and how dependencies are introduced.

Example 1:
[paste excerpt]

Example 2:
[paste excerpt]

Example 3:
[paste excerpt]
:::

3. Read the standards it extracts. Correct anything that is wrong or too vague.

::: followup Follow up with this
Rewrite the standards as a short checklist I can paste into future Claude coding prompts. Keep it practical and specific to this repo.
:::

4. Now test it on a small task.

::: followup Follow up with this
Using that checklist, propose a small implementation for [feature or refactor]. Before writing code, tell me which checklist items matter most for this task.
:::

5. Save the checklist in your notes or in a repo-safe draft file.

You're done for the day. Tomorrow: installing the local coding workflow.

::: takeaway
Examples make taste usable. Once Claude can name your team's standards, its first draft gets closer to the code you would actually review.
:::
