# Model guidance and lesson visuals

Reviewed 11 December 2026. This review covers the four persona tracks, their lesson metadata, the shared model variables, the screenshot registry, and the authoring guidance.

## Choosing a model and effort

Opus 5.5 is a supported choice for a long coding or knowledge-work task. Sonnet 5.5 and Haiku 5.5 give learners other starting points when turnaround matters. Anthropic also lists Fable 5.2 for demanding work. A learner can complete the model exercise with one available model and two visible effort settings, or score the supplied answers against the fixture. The app expands versioned model examples from `src/content/claude-models.ts`. [Anthropic model lineup](https://platform.claude.com/docs/en/models/overview)

| Surface                | How to select and record a configuration                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude.ai              | Open the model menu next to Send. Read the model name and choose **Effort** if available. Record exactly what the menu shows. The plan and administrator settings can affect the choices. [Claude Help Center](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)                                                                                                                                                  |
| Claude Code            | Use `/model` to see the choices in the session and `/effort` to inspect or change the level. An alias such as `opus` can resolve to a different version over time or across deployments. Record the displayed version and effort. [Claude Code model configuration](https://code.claude.com/docs/en/model-config)                                                                                                                                             |
| Anthropic Messages API | For Opus 5.5, send `"model": "claude-opus-5-5"`. Set `output_config.effort` to `low`, `medium`, `high`, `xhigh`, or `max`. Omission uses this model’s API default of `medium`. Adaptive thinking is always on. For a reproducible run, record the request settings and response usage. [Model specification](https://platform.claude.com/docs/en/models/opus-5-5/overview) · [Effort parameter](https://platform.claude.com/docs/en/build-with-claude/effort) |

### Comparing two runs

Write the acceptance check before opening a fresh session. Use the same input snapshot, prompt, tool access, and output format. For an Opus 5.5 effort comparison, start at `medium` and repeat at `high` if both are available. In Claude Code, `/effort status` shows the effective setting, which can reflect local settings or an organisation cap. For a model comparison, hold the visible effort setting constant where possible. Identical level names describe settings within each model and can entail different amounts of computation. [Claude Code effort guidance](https://code.claude.com/docs/en/model-config#adjust-effort-level)

| Track            | A check with an answer independent of Claude                                                                                                                                                          |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Developer        | An open, archived, and completed task together yield an active count of one. Include an archived task in the regression test and confirm it fails on the original code.                               |
| Product Manager  | In the updated invite PRD, a queued resend starts the 24-hour cooldown. A failed queue request does not. The revised requirement and acceptance check should agree with D2.                           |
| Product Designer | In the booking conflict, the original 10:00 reservation survives the failed 13:00 change. Check the recovery action against the actual variant and the keyboard evidence before accepting a critique. |
| QA               | The flaky fixture fails on attempt one and passes on retry. Both attempts belong in the report. The cause of the 503 remains unconfirmed.                                                             |

For each run, save the expected result, observed failure or pass, elapsed time, and usage or cost **only when reported**. A higher setting earns its place when it fixes a named failure at an acceptable cost or delay. Mark supplied responses as worked examples. They support scoring practice and make no claim about a model’s measured performance.

**Fixture checks run during this audit**

- Developer’s starter function returned `2` for open, archived, and completed tasks. That reproduces the defect behind the expected answer of `1`.
- The PM v2 reference PRD passed all nine structural checks in `evaluate-prd.mjs`. Its human rubric separately asks whether a cited source actually supports each claim.
- Running the designer prototype’s recovery handler in a DOM harness kept the 10:00 reservation and focused 11:00 after the failed 13:00 change. Selecting 15:00 then updated the booking and focused its confirmation heading.
- QA’s offline `qa-bot.mjs verify` classified all four supplied evidence packets as expected and distinguished the grounded draft from the overconfident draft.

These are local fixture observations. The audit verified the model controls against documentation. No timed or metered Anthropic inference benchmarks were run.

## What learners can see

At the start of this pass, 16 registered PNGs appeared across eight Developer lessons (Days 0, 3, 4, 8, 9, 14, 18 and 19). The other three tracks had no embedded figures. The removed Desktop model-picker screenshot and blank composer are absent from the shipped app. Developer’s retained images show the starter files, command output, approval dialogs and skill discovery in a practice workspace. The write-approval caption identifies the local test provider.

The refreshed lesson Markdown contained the following figure placements at review. Each `::: screenshot` line counts as one placement. Reusing an ID in a second lesson increases the placement count and leaves the distinct ID count unchanged.

| Track            | Lessons | Lessons with a figure | Figure placements | Distinct IDs |
| ---------------- | ------: | --------------------: | ----------------: | -----------: |
| Developer        |      42 |                    30 |                38 |           32 |
| Product Manager  |      31 |                    12 |                12 |           12 |
| Product Designer |      31 |                    23 |                25 |           25 |
| QA               |      31 |                    11 |                11 |           10 |
| **Total**        | **135** |                **76** |            **86** |       **79** |

To reproduce the inventory, run `rg -n '^::: screenshot ' src/content --glob '*.md'`, group by persona directory, and count distinct lesson paths and IDs. Then run `pnpm exec vitest run src/content/seed.test.ts` to validate the references against the registry, alt text, full-size links, and PNG headers. Placement counts alone do not establish that the referenced assets are complete.

| Lesson group                        | Visual evidence worth placing at the decision                                                                                                                                                                    |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Access and setup                    | Place a folder listing, loaded local prototype, or first successful check after the action it confirms. If browser model controls differ, the live help link and written selection step let the learner proceed. |
| Developer implementation and review | Show the exact failed assertion, passing rerun, retained diff, or review finding. Include enough of the command or source line for the learner to repeat the check.                                              |
| PM evidence and revision            | Pair a source or decision ID with the changed requirement and acceptance check. Show the difference between the two PRD revisions where the learner evaluates it.                                                |
| Designer critique and handoff       | Show the failed time change, preserved booking, available recovery action and final confirmation in the same fixture. Use the keyboard observation for focus order.                                              |
| QA execution and triage             | Show attempt, assertion, response and reload state together where they inform classification. A fail-then-pass pair provides different evidence from a persistent regression.                                    |
| Handoff and later practice          | Prefer copyable, searchable text for a short prompt, status note or rubric. Reuse an image when the learner must inspect the same detail again.                                                                  |

### Capture gaps

A current authenticated Claude.ai picker and effort menu would help someone locate the controls on Developer Day 1. Capture the actual browser menu from an approved account, crop account details, and date the caption. The documented menu path and supplied answers keep that exercise usable across plans. A permission dialog for Figma or a browser connector needs its own capture from the matching product and role. A prototype screenshot establishes what a design does, while a connector screenshot establishes only what access was requested. [Browser controls](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)

### Verifying a figure

1. Follow the lesson’s stated action from the same fixture revision and compare the result with the text beside the figure. For a tool run, keep the command, input and observable result together. For a supplied draft, caption it as an example.
2. Check the pixels against the alt text and caption. Use the real product and exact surface for interface instructions. A rendered report or terminal excerpt should identify the command or fixture that produced it.
3. Check every lesson figure against its registry entry and the asset on disk. Confirm the intrinsic dimensions and open the rendered lesson at narrow and desktop widths. The decisive value should also appear in text beside the figure.
4. When a model or menu changes, check the relevant official source, update the central model variable or surface instruction, and update the reviewed date on the affected lesson. Replace a screenshot when its controls would direct learners to the wrong action.
