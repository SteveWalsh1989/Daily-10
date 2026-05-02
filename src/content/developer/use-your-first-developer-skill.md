---
title: 'Use your first developer skill'
estimatedMinutes: 10
focus: 'Tools'
---

You now have Claude Code installed, basic boundaries set, and project instructions in place. This is the right moment to try a reusable skill: a focused workflow that tells Claude how to handle a recurring developer job.

Skills are useful because they package judgment. Instead of rewriting the same review prompt every time, you can run a consistent workflow for PR review, merge conflicts, PR descriptions, issue reproduction, test ideas, or release-risk checks.

Today you will use a PR reviewer skill on one small diff.

::: screenshot shared/claude-code/slash-command-menu

1. Open Claude Code in a repo with a small branch diff. If you do not have one, make a harmless scratch change in your practice repo.
2. Ask Claude to create or use a PR reviewer skill.

::: prompt Paste this in Claude Code
Create a small PR reviewer skill for this repo, then run it on the current branch diff.

The skill should:

- Review correctness risks first
- Flag unrelated file changes
- Check whether tests, type checks, or lint are missing
- Notice unclear naming, comments, or over-broad refactors
- Separate blockers from suggestions
- Avoid rewriting the code unless I explicitly ask

First show me the skill instructions you would use. Do not edit files yet.
:::

3. Read the proposed skill. Tighten anything that is too vague or too broad.
4. Run it on the diff.

::: followup Follow up with this
Run that PR reviewer skill on this branch now. Give me:

- Blockers
- Suggestions
- Missing verification
- One sentence describing the risk level of the diff
  :::

5. Pick one useful finding and decide whether to fix it, ignore it, or add it to the PR notes.
6. Save the skill only if it produced better output than a normal prompt.

::: followup Follow up with this
If this skill is worth keeping, save the shortest useful version in the appropriate Claude Code skills, slash command, or repo prompt location. Also list three other developer skills I could build later.
:::

Other strong developer skill ideas: merge conflict helper, PR description writer, issue-to-repro helper, edge-case generator, review feedback drafter, release-risk checker.

You're done for the day. Tomorrow: turning a messy issue into a reproduction.

::: takeaway
A good skill makes a repeated workflow stricter and easier to run. Start with one concrete job, test it on a real diff, and keep only what improves the result.
:::
