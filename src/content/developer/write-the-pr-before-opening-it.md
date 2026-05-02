---
title: 'Write the PR before opening it'
estimatedMinutes: 10
focus: 'Quality'
---

A good PR is not just a diff. It is the problem, the approach, the risk, and the verification in a form another developer can challenge. Claude can help find gaps before a reviewer has to spend time on them.

Today you will use Claude to prepare the branch story before opening the PR.

1. Open Claude Code on a branch with a small change. If you do not have one, use the test/fix from this track's bug-fix sequence.
2. Ask for a pre-PR pass.

::: prompt Paste this in Claude Code
Review the current branch diff against the base branch.

Do not edit yet. I want:

- A one-paragraph PR summary
- The user-visible or developer-visible behavior change
- The riskiest part of the diff
- Tests/checks already run
- Tests/checks still missing
- Any unrelated changes that should be split out
- Ticket, issue, or PR links that should be included
- Follow-up work that should be named separately from completed work
  :::

3. Read the risks and missing checks. Run or add what is reasonable.
4. Ask for the final PR description.

::: followup Follow up with this
Write a concise PR description with these sections:

Problem
Solution
Validation
Risks
Links
Follow-up

Keep it factual and avoid hype.
:::

5. Compare the description to the diff. If it overclaims, correct it.

You're done for the day. Tomorrow: turning PR readiness into a reusable skill.

::: takeaway
Before human review, make the branch easier to understand and easier to challenge.
:::
