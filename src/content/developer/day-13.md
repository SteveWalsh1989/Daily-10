---
day: 13
title: 'Create a repo brief'
estimatedMinutes: 10
focus: 'Context'
---

Yesterday you let Claude make one tiny edit. Today you will give it a standing source of repo context. A short brief saves every future session from the same warm-up questions: what this project is, how it runs, what commands matter, and what areas need caution.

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
A repo brief saves repeated explanation. Claude starts closer to your team's assumptions and spends less time rediscovering basics.
:::
