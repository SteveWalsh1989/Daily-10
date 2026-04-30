---
day: 14
title: 'Write the PR before opening it'
estimatedMinutes: 10
focus: 'Review'
---

A good PR is not just a diff. It is a clear explanation of the problem, the approach, the risk, and the verification. AI can help you find gaps before a reviewer does.

Today you will ask AI to review your branch as if it is preparing the PR.

1. Open your local coding tool on a branch with a small change. If you do not have one, use the test/fix from Days 11 and 12.
2. Ask for a pre-PR pass.

::: prompt Paste this in the local coding tool
Review the current branch diff against the base branch.

Do not edit yet. I want:

- A one-paragraph PR summary
- The user-visible or developer-visible behavior change
- The riskiest part of the diff
- Tests/checks already run
- Tests/checks still missing
- Any unrelated changes that should be split out
  :::

3. Read the risks and missing checks. Run or add what is reasonable.
4. Ask for the final PR description.

::: followup Follow up with this
Write a concise PR description with these sections:

Problem
Solution
Validation
Risks

Keep it factual and avoid hype.
:::

5. Compare the description to the diff. If it overclaims, correct it.

You're done for the day. Next week, you will use AI for review, debugging, and ongoing engineering judgment.

::: takeaway
Before asking humans to review your work, use AI to make the diff easier to understand and easier to challenge.
:::
