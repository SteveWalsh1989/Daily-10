---
day: 21
title: 'Build a code review lens'
estimatedMinutes: 10
focus: 'Quality'
---

Claude can review code, but generic review comments are not enough. Your team has a specific bar: certain risks matter more, certain patterns are discouraged, and certain tradeoffs are normal. A review lens makes that bar explicit, so Claude looks for the kinds of issues your team actually cares about.

Today you will build a reusable review lens for your repo, improving the signal of future self-reviews and branch checks.

1. Gather two or three examples of useful review comments. Use your own comments, team comments, or comments you wish someone had left.
2. Open a new chat.

::: prompt Paste this prompt and hit Enter
I want to build a code review lens for my repo.

Here are examples of review comments I consider useful:

Example 1:
[paste review comment]

Example 2:
[paste review comment]

Example 3:
[paste review comment]

Extract the review principles behind these comments. Focus on what risks the reviewer is looking for, how they phrase concerns, and what makes the feedback actionable.
:::

3. Correct anything too broad or too harsh.
4. Turn it into a checklist.

::: followup Follow up with this
Rewrite this as a practical checklist for reviewing a branch. Group it by correctness, maintainability, user impact, tests, and communication. Keep it short enough to reuse.
:::

5. Save the checklist in your notes or repo brief if appropriate.

You're done for the day. Tomorrow: using that lens on your own branch.

::: takeaway
Claude's review gets much better when it knows what your team considers a useful review, not just what generic best practices say.
:::
