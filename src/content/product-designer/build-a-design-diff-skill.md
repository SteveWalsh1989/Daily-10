Use the bundled `design-review` skill as a structural example. Create `.claude/skills/design-diff/SKILL.md` with `name: design-diff` and a description about selecting review states from a diff. Use `evidence/R-01-screen-inventory.md` as its menu of states. [Claude Code skills](https://code.claude.com/docs/en/skills)

::: prompt Write the review planner
Draft a skill that takes a CSS or copy diff and a screen inventory. Return the smallest set of state and viewport pairs that can expose its effects. For each, include the user action and one expected observation.
:::

Plant `max-height: 1em` and `overflow: hidden` on `.status[data-kind='error']` inside the narrow media query of a practice copy. Run `/design-diff` on the patch. Its plan should call for a narrow 13:00 conflict. Execute the check and remove the planted change.

::: takeaway
A useful review plan chooses the state where the changed rule can actually take effect.
:::
