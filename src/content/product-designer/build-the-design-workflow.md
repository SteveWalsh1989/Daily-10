Run the supplied project-local **design-review** skill. Its instructions apply the Roomline rubric, cite the supplied evidence, and return a check you can run.

1. Extract the [Roomline pack](/practice/designer-studio-booking.zip) and open `.claude/skills/design-review/SKILL.md` in your editor. The `.claude` directory may be hidden. Learners can reuse this skill in approved projects by placing the file at the same path.
2. With Claude Code available, start `claude` from the extracted folder and enter the command below. If the command is missing, verify your working folder and reopen the session. See the [Claude Code skill guide](https://code.claude.com/docs/en/skills).

::: screenshot product-designer/design-review-skill

::: prompt Run in Claude Code
/design-review evidence/R-03-interaction-log.md
:::

::: note Browser-only route
In a fresh Claude chat, paste the skill instructions below the frontmatter. Replace the `$ARGUMENTS` line with “Review R-03 for the missing baseline recovery path.” Attach `evidence/brief.md` and `evidence/R-03-interaction-log.md` from the pack.
:::

**Done when** the result cites R-03 B1 or B2 for the baseline recovery gap and includes one runnable acceptance check. Compare your output with `evidence/R-06-worked-review.md`. A successful pass keeps the screen-reader announcement open.

::: takeaway
A working skill has a location, an invocation, and an output you can validate.
:::
