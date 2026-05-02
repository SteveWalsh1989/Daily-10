---
day: 13
title: 'Create a repo brief'
estimatedMinutes: 10
focus: 'Context'
---

Yesterday you let Claude make one tiny edit. Today you will give it a standing source of context so it does not have to rediscover the repo from scratch every time. A short repo brief saves time immediately because every future session can start with the same commands, architecture notes, and boundaries.

For Claude Code this file is usually `CLAUDE.md`. Write down how the repo works, what commands matter, and what boundaries Claude must respect.

1. Open Claude Code in the repo.
2. Ask it to inspect without editing.

::: prompt Paste this in Claude Code
Inspect this repo and propose a short repo brief for future Claude coding sessions.

Include:

- What this project does
- Main framework, language, and package manager
- Important commands for dev, format, lint, typecheck, and test
- Code style or architecture patterns that are obvious from the files
- Areas that should not be touched without explicit permission

Do not edit files yet. Show me the proposed brief first.
:::

3. Read the proposed brief carefully. Correct anything it guessed.
4. Ask it to save the brief as `CLAUDE.md` in the repo root. If `CLAUDE.md` already exists, ask Claude to merge rather than overwrite.

::: followup Follow up with this
Save the approved brief as `CLAUDE.md` in the repo root. If the file already exists, preserve the existing instructions and add only what is useful. Show me the diff.
:::

5. Keep the brief short. If it becomes a dumping ground, Claude will stop using it well.

You're done for the day. Tomorrow: giving Claude a small slice of code instead of the whole repo.

::: takeaway
A repo brief turns local context into reusable context. It helps Claude start from the same assumptions your team already has.
:::
