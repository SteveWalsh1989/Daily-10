Compare two models you can access, such as {{CLAUDE_MODEL_COMPARISON_EXAMPLES}}. Keep the prompt, tools, and source context the same in fresh sessions. Record the exact model and effort shown. In Claude Code, use `/model` and `/effort`. In Claude.ai, use the model menu beside Send, where an effort option may also be available. [Claude Code model settings](https://code.claude.com/docs/en/model-config#adjust-effort-level)

::: prompt Run this challenge in both sessions
The task list counts items whose status is not 'done'. Only 'open' should count. Give the smallest predicate change and one regression fixture that would fail on the old predicate. State the expected and actual old counts. Read-only.
:::

Score each response against the reference **before** comparing time or usage. The predicate is `status === 'open'`. With one open and one archived task, the old count is `2` and the correct count is `1`. Record correctness, turn time, and usage if your interface shows it. Label unknown values accordingly.

Only one model available? Use the same model at two supported effort levels, or score these two sample answers:

- **Sample A** uses `status === 'open'` and checks open plus archived, expecting `1` instead of the old `2`.
- **Sample B** proposes the same predicate but checks open plus done, where both versions return `1`.

::: screenshot developer/archive-model-reference

::: bonus Try one deliberate escalation
If {{CLAUDE_OPUS_EXAMPLE}} or another available model misses a fixture at `medium`, try the same exercise at `high` in a fresh session if the setting is available. Record whether the specific failure disappears and whether the extra time or reported usage is worthwhile. In the Claude API, effort is set through `output_config.effort`. The model `{{CLAUDE_OPUS_API_ID}}` defaults to `medium` on the API and always uses adaptive thinking. [Anthropic's effort reference](https://platform.claude.com/docs/en/build-with-claude/effort)
:::

::: takeaway
Pick the quickest setup that clears your correctness checks and record when you would increase effort or switch models.
:::
