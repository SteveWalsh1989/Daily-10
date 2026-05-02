---
day: 22
title: 'Review your branch before others do'
estimatedMinutes: 10
focus: 'Quality'
---

Today you will use yesterday's review lens on your own work. The point is not to make Claude approve the branch. The point is to find the thing you missed before another developer has to spend attention on it. This gives you a practical pre-review habit: use Claude to reduce avoidable reviewer load, then decide yourself which findings are real.

1. Open a branch with a small diff.
2. Open Claude Code.

::: prompt Paste this in Claude Code
Review the current branch diff using this review lens:

[paste your checklist from yesterday]

Start with findings only. For each finding, include:

- The file and line if you can identify it
- The risk
- Why it matters
- A suggested fix

If there are no findings, say that and list remaining test gaps.
:::

3. Read the findings like a reviewer, not like a defendant. Decide what is real.
4. For one real issue, ask for a focused fix.

::: followup Follow up with this
Fix only the first real issue. Keep the change scoped to the affected files and preserve the rest of the branch.
:::

5. Run the relevant verification.
6. Ask Claude to update the PR description if the fix changes the story.

You're done for the day. Tomorrow: debugging with hypotheses instead of guesses.

::: takeaway
Claude's review is most useful before human review, when it catches avoidable issues and tightens the branch story.
:::
