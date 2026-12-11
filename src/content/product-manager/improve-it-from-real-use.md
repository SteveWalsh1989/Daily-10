Prepare a v2 PRD after the team adds a real constraint. First review your v1 using the checks in the practice README. Use `reference/prd-v1.md` if you need a baseline.

1. Read `evidence/update.md` (`D2`). The 24-hour cooldown begins after a resend queues successfully. A failed queue request does not start it.
2. In the same Claude Code session, tell Claude to use your reviewed v1 draft as the baseline, then invoke `/auto-prd v2`. In chat, reuse the skill instructions with `v2`, plus both the updated evidence and the v1 draft.
3. Save the result as `prd-v2.md`. Compare the files side by side or run `diff -u prd-v1.md prd-v2.md` in the practice folder.

::: screenshot product-manager/revision-diff

::: prompt Review the draft against the evidence change
For this v1-to-v2 diff, pair every material change with an exact source ID. Point out one necessary scope, acceptance or measurement change that is missing. Flag any existing decision, baseline or target that changed without new evidence.
:::

Verify in `D2` that blocked attempts count separately from queued resends. Check that the baseline remains 32/80 and the uplift target remains open. If you need a worked comparison, diff the two reference drafts.

::: takeaway
A PRD revision should explain which evidence changed the requirements and what that means for acceptance and measurement.
:::
