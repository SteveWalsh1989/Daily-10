---
day: 13
title: 'Create a repo brief'
estimatedMinutes: 10
focus: 'Context'
---

Yesterday you let AI make one tiny edit. Today you will give it a standing source of context so it does not have to rediscover the repo from scratch every time.

For many tools this file is `CLAUDE.md`, `AGENTS.md`, or a project-specific instructions file. The exact name matters less than the habit: write down how the repo works, what commands matter, and what boundaries the AI must respect.

1. Open your local AI coding tool in the repo.
2. Ask it to inspect without editing.

::: prompt Paste this in the local coding tool
Inspect this repo and propose a short repo brief for future AI coding sessions.

Include:

- What this project does
- Main framework, language, and package manager
- Important commands for dev, format, lint, typecheck, and test
- Code style or architecture patterns that are obvious from the files
- Areas that should not be touched without explicit permission

Do not edit files yet. Show me the proposed brief first.
:::

3. Read the proposed brief carefully. Correct anything it guessed.
4. Ask it to save the brief in the repo's existing AI instruction file if one exists. If none exists, ask what file name best matches your tool and repo conventions.

::: followup Follow up with this
Save the approved brief in the appropriate repo instruction file. If the file already exists, preserve the existing instructions and add only what is useful. Show me the diff.
:::

5. Keep the brief short. If it becomes a dumping ground, the tool will stop using it well.

You're done for the day. Tomorrow: giving AI a small slice of code instead of the whole repo.

::: takeaway
A repo brief turns local context into reusable context. It helps AI start from the same assumptions your team already has.
:::
