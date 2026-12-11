Copy the structure of the pack's `/auto-prd` skill into `.claude/skills/ticket-check/SKILL.md`. Give it the name `ticket-check` and a description about reviewing one ticket. Its output should be either “ready” with the acceptance example, or one question whose answer would change the work. [Claude Code skills](https://code.claude.com/docs/en/skills)

::: prompt Draft the ticket checker
Write a project skill that checks for a decision owner, one concrete example and a verifiable outcome. Ask only for information missing from the ticket or its cited decision. Return ready when all three are present.
:::

Try `/ticket-check` on “Improve resend” and on “Onboarding PM, D1: when a pending invite queues, show Resend queued; verify the queued event in the preview.” Run separately. The vague ticket needs a question; the second should pass without demanding an invented target or rollout date.

::: takeaway
Test a review skill on a ready ticket so it learns when to stop asking questions.
:::
