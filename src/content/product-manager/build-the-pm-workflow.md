Generate a v1 PRD from the evidence you mapped. Use the [practice pack](/practice/product-manager-prd.zip). The project-level `auto-prd` skill reads the selected snapshot and returns Markdown in chat for review.

1. Open Claude Code inside the extracted folder. Check that `.claude/skills/auto-prd/SKILL.md` exists and review its instructions.
2. Invoke `/auto-prd v1`. If the command is missing, verify the exact location and reopen Claude Code from the practice folder. [Claude Code skills reference](https://code.claude.com/docs/en/skills).

::: screenshot product-manager/skill-file

::: note Browser option
Paste the text of the skill below its YAML header, replace `$ARGUMENTS` with `v1`, and paste `evidence-and-template.md` plus the six v1 evidence files with their filenames. The practice README has a complete walkthrough.
:::

::: prompt Audit the first generated draft
Check the draft using the six v1 sources. Find one fact with a strong citation, one open product decision and one statement that needs a correction. For each, show the draft sentence, the source ID and the reason.
:::

Open one cited file and verify the cited material. Check that the proposed reminders remain deferred. Save the draft as `prd-v1.md` to review tomorrow. If you’re working offline, use `reference/prd-v1.md` to practise the review.

::: takeaway
The first auto-PRD run succeeds when another person can verify a material claim from the cited file.
:::
