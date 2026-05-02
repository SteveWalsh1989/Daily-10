---
title: 'Set up useful Claude instructions'
estimatedMinutes: 10
focus: 'Context'
---

Yesterday you let Claude make one tiny edit. Today you will give it standing instructions so it does not have to rediscover your preferences, repo commands, and boundaries every session.

There are three different kinds of reusable context worth separating:

- Global `CLAUDE.md` is for how you like Claude to work across projects: communication style, default engineering standards, review strictness, and when to ask before editing.
- Project `CLAUDE.md` is for this repo: commands, architecture, conventions, risky areas, and team-specific rules.
- `MEMORY.md` is for durable facts or preferences you want remembered, not step-by-step execution rules. Keep it short and avoid putting repo commands there.

Today you will create or improve the project-level instructions. If you already have a global `CLAUDE.md`, use it as a personal baseline and keep repo details out of it.

1. Open Claude Code in the repo.
2. Ask it to inspect without editing.

::: prompt Paste this in Claude Code
Inspect this repo and propose useful project-level Claude instructions.

Include:

- What this project does
- Main framework, language, and package manager
- Important commands for dev, format, lint, typecheck, and test
- Code style or architecture patterns that are obvious from the files
- Areas that should not be touched without explicit permission
- Any project-specific rule that belongs here instead of my global Claude instructions

Do not edit files yet. Show me the proposed instructions first.
:::

3. Read the proposal carefully. Remove guesses, vague preferences, and anything that belongs in your global instructions instead.
4. Ask Claude to save it.

::: followup Follow up with this
Save the approved project instructions as `CLAUDE.md` in the repo root. If the file already exists, preserve the existing instructions and add only what is useful. Show me the diff.
:::

5. Add one maintenance rule so the file keeps improving from real use.

::: followup Follow up with this
Add a short instruction that I should review this `CLAUDE.md` when Claude repeatedly misses the same preference, command, boundary, or review standard. Keep the file concise.
:::

6. If you use `MEMORY.md`, add only one durable preference today.

::: followup Optional follow up
Suggest one thing from this session, if any, that belongs in `MEMORY.md` rather than `CLAUDE.md`. If nothing belongs there, say so.
:::

You're done for the day. Tomorrow: using your first reusable developer skill.

::: takeaway
Use global instructions for your defaults, project instructions for repo-specific rules, and memory for durable facts. Review them often enough that they keep matching how you actually work.
:::
