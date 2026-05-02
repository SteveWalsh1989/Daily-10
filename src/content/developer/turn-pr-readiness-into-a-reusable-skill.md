---
title: 'Turn PR readiness into a reusable skill'
estimatedMinutes: 10
focus: 'Delivery'
---

You tried an early PR reviewer skill in Week 2. Now you have more experience with scoping, tests, implementation, review, debugging, and PR writing. Today you will turn that routine into a stronger reusable skill.

The goal is not a bigger checklist. The goal is a skill strict enough to catch common PR problems and practical enough that you will actually run it.

1. Open Claude Code in a repo with a branch diff.
2. Ask Claude to design the skill before saving it.

::: prompt Paste this in Claude Code
Create a reusable PR readiness skill for this repo.

The skill should run this workflow:

1. Review the current branch diff against the base branch.
2. Identify correctness and regression risks first.
3. Check for unrelated changes, generated-file noise, broad refactors, and unclear naming.
4. Check whether tests, type checks, lint, or manual verification are missing.
5. Ask me before making fixes.
6. After issues are addressed, draft a concise PR description with summary, user impact, testing, risk, links or issue references, and follow-up work separated from completed work.

Also include:

- What context the skill needs before running
- What it should never do without permission
- How it should separate blockers from suggestions
- How it should keep the output short
- How it should check for ticket links, user impact, verification, and follow-up notes

First show me the skill instructions. Do not create files yet.
:::

3. Review the proposed skill. Remove anything that feels generic or too soft.
4. Save it in the right place for your Claude setup.

::: followup Follow up with this
Save this as a Claude Code skill, slash command, or repo prompt in the most appropriate location for this repo. Keep the instructions short. Show me the file or note you create.
:::

5. Run it on the current branch.

::: followup Follow up with this
Run the PR readiness skill on this branch now. Do not edit files. Give me blockers, suggestions, missing verification, missing ticket or issue links, follow-up work that should be separated, and a draft PR description only if the branch is ready.
:::

6. If the skill output is too broad, revise the skill itself rather than compensating manually every time.

::: followup Follow up with this
Revise the skill so next time it gives fewer generic comments and focuses more on this repo's real PR risks. Show me the diff to the skill instructions.
:::

Ideas for future developer skills: merge conflict resolver, PR description writer with links, issue-to-repro helper, flaky-test triage helper, review-comments-in-my-voice helper, refactor guardrail checker.

You're done for the day. Tomorrow: writing a tiny decision record.

::: takeaway
Turn repeated PR judgment into a reusable skill only after you know what good output looks like. The skill should enforce your review habits, not hide them.
:::
