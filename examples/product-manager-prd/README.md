# Manual invite resend · PM practice

This fictional case follows a workspace onboarding team from evidence gathering to a reviewed product requirements document (PRD). The archive includes a working Claude Code skill, source materials, reference drafts and a small evaluator. Open this folder in an editor that shows hidden files so you can see `.claude/skills/auto-prd/SKILL.md`.

When working directly from a repository checkout, copy `skill/SKILL.md` to `.claude/skills/auto-prd/SKILL.md` inside this practice folder. The download already has the skill in place.

## Open the contributor preview

Open `preview/index.html` in a browser. Click **Resend invite** twice to see a queued job and a blocked repeat in the event log. The starter deliberately reports the queued job as “Email delivered” for the copy-review exercise. Reload to reset the fixed practice clock and invite. To check a recovery, select **Pending invite with queue failure**, click Resend, switch to **Pending invite**, and retry without reloading.

## Start a draft

### Claude Code

1. Open a terminal in this extracted folder and run `claude`.
2. Run `/auto-prd v1`. Review the Markdown in chat and save it as `prd-v1.md` in the practice folder.
3. On the second run, tell Claude to use `prd-v1.md` as the approved baseline and invoke `/auto-prd v2`. Review and save the second output as `prd-v2.md`. The shipped reference baseline also works for the v2 exercise.

The [Claude Code skills reference](https://code.claude.com/docs/en/skills) covers project skills and manual invocation.

### Browser chat

Copy the text after the YAML frontmatter in `.claude/skills/auto-prd/SKILL.md` and replace `$ARGUMENTS` with `v1`. Paste it, `evidence-and-template.md`, and the contents of the six v1 evidence files into a Claude chat. For v2, replace the argument with `v2` and include `evidence/update.md` and your accepted v1 draft. Label each file by name before pasting. Compare the returned drafts in an editor.

### Offline replay

Read `reference/prd-v1.md` and `reference/prd-v2.md` to practise the review and revision without an account. With Node installed, run the evaluator from this folder on the reference or your own file.

```sh
node evaluate-prd.mjs v1 reference/prd-v1.md
node evaluate-prd.mjs v2 reference/prd-v2.md
diff -u reference/prd-v1.md reference/prd-v2.md
```

A diff exit code of 1 means the files differ. On Windows, use your editor’s file comparison if `diff` is unavailable.

## Human review rubric

Score each item 0 or 1. Quote the PRD line or source that determined each score. A score of 5/5 plus the structural checks is the exercise’s release criterion. For the fictional product, the PM still decides whether to approve the scope.

| Check          | One point when                                                                                                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Evidence       | Every material fact has a nearby, accurate source ID. The 7/12 support tally and 32/80 acceptance baseline keep their distinct denominators and populations.                       |
| Authority      | The document shows the Sales request and PM decision separately. The 15-point suggestion appears only as unsupported or is omitted.                                                |
| Testability    | There are observable checks for queued success, queue failure and an ineligible invite. v2 also covers a blocked repeat, the displayed next time and retry after a failed request. |
| Measurement    | Acceptance has a seven-day window and eligible-invite denominator. Email complaints are a guardrail, target and date stay open, and v2 counts blocked attempts separately.         |
| Change control | v1 omits D2. v2 traces the changed requirement, acceptance check and metric to D2 while preserving the original scope decisions and baseline.                                      |

The script checks for structural markers in English Markdown. It cannot verify the meaning of a citation or decide whether the PRD is ready.
