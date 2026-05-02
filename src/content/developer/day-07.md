---
day: 7
title: 'Teach your code standards with examples'
estimatedMinutes: 10
focus: 'Quality'
---

Sometimes the problem is not that Claude writes broken code. It writes code that is technically fine but not how your team writes software. Giving it examples turns implicit taste into explicit standards, which makes later prompts sharper and code review less about style correction.

Today you will teach Claude a small slice of your team's taste so future suggestions can match the repo instead of sounding generically correct.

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
Examples turn vague taste into explicit standards. Once standards are explicit, Claude can follow them.
:::
