Create `.claude/skills/test-impact/SKILL.md` in the practice folder. Set `name: test-impact` and describe its input as a diff plus a test inventory. Use three sample changes: rename the Save label, remove the persistence write, and accept a string where `weeklySummary` must be boolean. [Claude Code skills](https://code.claude.com/docs/en/skills)

::: prompt Draft the selection skill
Write a skill that maps a changed behavior to the smallest relevant test. Quote the changed line, give one reason for each selection, and identify any uncovered case as a proposed check. Distinguish tests that exist from ones I would need to add.
:::

Run the skill on each change separately. Look for an accessible-name check, a save-then-reload check, and a direct rejected-input request respectively. Verify each claimed existing test in the repo. Score both the missed behaviors and the unrelated runs it proposed.

::: takeaway
A test-impact skill should identify the missing check as clearly as the one that already exists.
:::
