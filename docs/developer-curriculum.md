# Software Developer curriculum

The track contains 58 lessons from setup through Day 57. Most lessons take about ten minutes and finish with an artifact, decision, or check. The [practice task list](../examples/developer-task-list/README.md) is a small Vue 3 and TypeScript app with synthetic data. Learners can substitute an approved repository or use the provided examples in chat.

The practice path uses two independent changes. The first fixes a singular label, so learners can see a checked edit in Week 1. The second follows an archived-task counting bug through reproduction, a failing assertion, a fix, review, and a PR draft. The last weeks turn the resulting evidence into a local utility and a repeatable workflow. Later lessons include the needed sample inputs so learners can enter without completing the full sequence.

The [six-lesson pilot](https://github.com/SteveWalsh1989/Daily-10/pull/2) supplied the setup, first edit, permissions, project skill, and archive test walkthroughs. The map retains every lesson address. The pilot walkthroughs keep their core exercises, and the later debugging, review, and handoff lessons use the task-list project to replace generic prompts with observable outcomes.

## Lesson map

### Setup

| Day | Lesson                                                                                                 | Refresh | Completion evidence                                                            |
| --- | ------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------ |
| 0   | [Set up your Claude coding workspace](../src/content/developer/set-up-your-claude-coding-workspace.md) | Keep    | Open Claude and the practice folder. Save the command and its starting result. |

### Week 1 · Context and models

| Day | Lesson                                                                                                         | Refresh | Completion evidence                                                                                |
| --- | -------------------------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------- |
| 1   | [Choose the right model for the job](../src/content/developer/choose-the-right-model-for-the-job.md)           | Revise  | Compare two answers against a known count and a test that can catch the bug.                       |
| 2   | [Choose the right Claude surface](../src/content/developer/choose-the-right-claude-surface.md)                 | Revise  | Use the same label brief in chat and in a repository. Verify the singular case.                    |
| 3   | [Define good before asking for code](../src/content/developer/define-good-before-asking-for-code.md)           | Keep    | Write two concrete archive acceptance checks. Try Matt Pocock’s grill-me as an interview.          |
| 4   | [Give the smallest useful context](../src/content/developer/give-the-smallest-useful-context.md)               | Keep    | Supply the minimum failing example. Compare the original answer with ayghri’s action-first format. |
| 5   | [Research before choosing an approach](../src/content/developer/research-before-choosing-an-approach.md)       | Keep    | Check the Node version and confirm how the test loads the TypeScript file.                         |
| 6   | [Run a code-risk check](../src/content/developer/run-a-code-risk-check.md)                                     | Keep    | Name one regression risk and the exact pair of inputs that can expose it.                          |
| 7   | [Teach your code standards with examples](../src/content/developer/teach-your-code-standards-with-examples.md) | Keep    | Turn an example of a descriptive test title into one reusable review rule.                         |

### Week 2 · Local agent workflow

| Day | Lesson                                                                                                     | Refresh | Completion evidence                                                               |
| --- | ---------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------- |
| 8   | [Install Claude Code](../src/content/developer/install-claude-code.md)                                     | Keep    | Start Claude Code in the intended folder and confirm the installed version.       |
| 9   | [Set permissions and boundaries](../src/content/developer/set-permissions-and-boundaries.md)               | Keep    | Inspect the Claude Code permission mode and decline a harmless unexpected write.  |
| 10  | [Review commands before they run](../src/content/developer/review-commands-before-they-run.md)             | Keep    | Explain what a proposed local check reads and approve only that command.          |
| 11  | [Use branches and worktrees safely](../src/content/developer/use-branches-and-worktrees-safely.md)         | Revise  | Verify the current branch or worktree and agree which files the session can edit. |
| 12  | [Set up useful Claude instructions](../src/content/developer/set-up-useful-claude-instructions.md)         | Keep    | Write project-level instructions and check which ones Claude loads.               |
| 13  | [Slice the task and make one tiny edit](../src/content/developer/slice-the-task-and-make-one-tiny-edit.md) | Revise  | Approve a one-file test edit and verify the updated pass count.                   |
| 14  | [Use your first developer skill](../src/content/developer/use-your-first-developer-skill.md)               | Keep    | Create a project review skill and confirm one finding against actual files.       |

### Week 3 · Debugging and verification

| Day | Lesson                                                                                           | Refresh | Completion evidence                                                                    |
| --- | ------------------------------------------------------------------------------------------------ | ------- | -------------------------------------------------------------------------------------- |
| 15  | [Turn an issue into a repro](../src/content/developer/turn-an-issue-into-a-repro.md)             | Revise  | Reproduce how the active count stays wrong after archiving the open task.              |
| 16  | [Debug with hypotheses](../src/content/developer/debug-with-hypotheses.md)                       | Revise  | Call the counter directly to distinguish a filter defect from a UI event defect.       |
| 17  | [Generate edge cases before tests](../src/content/developer/generate-edge-cases-before-tests.md) | Keep    | Choose the smallest fixture that the old counting rule gets wrong.                     |
| 18  | [Write the failing test first](../src/content/developer/write-the-failing-test-first.md)         | Keep    | Run the added archive regression test and confirm it fails with the expected mismatch. |
| 19  | [Make the narrow fix](../src/content/developer/make-the-narrow-fix.md)                           | Keep    | Change the predicate and rerun the identical check to see it pass.                     |
| 20  | [Refactor with guardrails](../src/content/developer/refactor-with-guardrails.md)                 | Revise  | Compare the same verification on both sides of one optional predicate refactor.        |
| 21  | [Turn the fix into a note](../src/content/developer/turn-the-fix-into-a-note.md)                 | Revise  | Save a note connecting symptom, cause, change, and observed test result.               |

### Week 4 · Review and delivery

| Day | Lesson                                                                                                         | Refresh | Completion evidence                                                                            |
| --- | -------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------- |
| 22  | [Build a code review lens](../src/content/developer/build-a-code-review-lens.md)                               | Revise  | Write and apply three review questions about behaviour and evidence.                           |
| 23  | [Review your branch before others do](../src/content/developer/review-your-branch-before-others-do.md)         | Revise  | Review the intended branch diff and verify a single coverage gap.                              |
| 24  | [Clean up a Claude diff](../src/content/developer/clean-up-a-claude-diff.md)                                   | Revise  | Remove one unrelated edit in a practice copy and recheck the narrower diff.                    |
| 25  | [Write the PR before opening it](../src/content/developer/write-the-pr-before-opening-it.md)                   | Revise  | Draft a PR from observed evidence and explain what native /ship and gstack can publish.        |
| 26  | [Turn PR readiness into a reusable skill](../src/content/developer/turn-pr-readiness-into-a-reusable-skill.md) | Revise  | Extend the read-only review skill to produce a PR draft when the evidence is present.          |
| 27  | [Write a tiny decision record](../src/content/developer/write-a-tiny-decision-record.md)                       | Revise  | Save one decision record and use Matt Pocock’s Wayfinder approach to map a dependent decision. |
| 28  | [Choose what to automate](../src/content/developer/choose-what-to-automate.md)                                 | Revise  | Choose a checkable automation candidate and inspect an Anthropic mod before considering it.    |

### Week 5 · Reusable workflows

| Day | Lesson                                                                                                           | Refresh | Completion evidence                                                                 |
| --- | ---------------------------------------------------------------------------------------------------------------- | ------- | ----------------------------------------------------------------------------------- |
| 29  | [Scope a developer workflow tool](../src/content/developer/scope-a-developer-workflow-tool.md)                   | Revise  | Turn a recurring developer task into a local input-output contract.                 |
| 30  | [Build the first version](../src/content/developer/build-the-first-version.md)                                   | Revise  | Build a minimal test-transcript helper and verify it on a complete input.           |
| 31  | [Improve it with a self-review](../src/content/developer/improve-it-with-a-self-review.md)                       | Revise  | Feed the helper an incomplete transcript and prevent a misleading success result.   |
| 32  | [Draft code review feedback in your voice](../src/content/developer/draft-code-review-feedback-in-your-voice.md) | Revise  | Draft one evidence-backed review comment in your own voice.                         |
| 33  | [Add a weekly improvement loop](../src/content/developer/add-a-weekly-improvement-loop.md)                       | Revise  | Measure one change to your routine over the next two uses.                          |
| 34  | [Hand off context between sessions](../src/content/developer/hand-off-context-between-sessions.md)               | Revise  | Test a four-line handoff in a fresh session and repair the missing context.         |
| 35  | [Compare models without vibes](../src/content/developer/compare-models-without-vibes.md)                         | Revise  | Compare models or effort levels on correctness first, then time and reported usage. |

### Week 6 · Team practice and follow-through

| Day | Lesson                                                                                                       | Refresh | Completion evidence                                                                                 |
| --- | ------------------------------------------------------------------------------------------------------------ | ------- | --------------------------------------------------------------------------------------------------- |
| 36  | [Use parallel Claude sessions carefully](../src/content/developer/use-parallel-claude-sessions-carefully.md) | Revise  | Give parallel sessions separate ownership and name the final integration check.                     |
| 37  | [Know when not to reach for Claude](../src/content/developer/know-when-not-to-reach-for-claude.md)           | Revise  | Apply a specific stop condition to sensitive data, shared-system changes, or unverifiable outcomes. |
| 38  | [Teach a teammate your workflow](../src/content/developer/teach-a-teammate-your-workflow.md)                 | Revise  | Guide a teammate from a safe fixture to a test they can run independently.                          |
| 39  | [Triage a CI failure with Claude](../src/content/developer/triage-a-ci-failure-with-claude.md)               | Revise  | Find the first actionable assertion in CI and reproduce it locally.                                 |
| 40  | [Prepare a clean demo](../src/content/developer/prepare-a-clean-demo.md)                                     | Revise  | Rehearse a 90-second issue-to-check-to-result demo using synthetic data.                            |
| 41  | [Map your next 30 days](../src/content/developer/map-your-next-30-days.md)                                   | Revise  | Commit to one learning habit, its first real use, and one 30-day measure.                           |

### Week 7

Inspect tools, evaluate skills, and handle review feedback.

| Day | Practice                                     | Result to check                                                              |
| --- | -------------------------------------------- | ---------------------------------------------------------------------------- |
| 42  | Read a skill before you install it           | Predict a skill's file and remote actions from its source.                   |
| 43  | Try a mod for one session                    | Compare a session-only context forecast with the CLI context breakdown.      |
| 44  | Give a skill three acceptance cases          | Evaluate one readiness skill on passing, failing, and missing evidence.      |
| 45  | Give a reviewer the diff and the requirement | Use a fresh review session to find a counterexample to a green check.        |
| 46  | Push back on an incorrect review comment     | Test two incoming review suggestions and reply with evidence.                |
| 47  | Move a reliable check out of the prompt      | Prove a formatter check fails on a deliberate error and passes after repair. |

### Week 8

Take one ticket through the factory and coordinate independent work.

| Day | Practice                                             | Result to check                                                            |
| --- | ---------------------------------------------------- | -------------------------------------------------------------------------- |
| 48  | Set up a one-ticket software factory                 | Carry an archived-count ticket from a failing check to independent review. |
| 49  | Find where your factory should stop                  | Resume an ambiguous ticket after recording the owner's decision.           |
| 50  | Take over a half-finished agent task                 | Reconcile a handoff with the uncommitted diff and actual test result.      |
| 51  | Use Herdr to manage two live tasks                   | Locate a waiting agent and answer it in the intended worktree.             |
| 52  | Optional lab: Give two agents competing explanations | Compare two teammates' explanations with a single investigation.           |

### Week 9

Ship a reviewed change, monitor it, and measure the workflow.

| Day | Practice                                    | Result to check                                                        |
| --- | ------------------------------------------- | ---------------------------------------------------------------------- |
| 53  | Try a shipping skill on a practice PR       | Verify one claim on the revision published by a shipping skill.        |
| 54  | Watch a check with /loop, then stop it      | Poll a practice CI result and confirm polling stops after failure.     |
| 55  | Run a monthly CLAUDE.md doctor              | Repair a stale instruction and retry the affected task.                |
| 56  | Find the correction you keep typing         | Find a repeated session correction and change the step that caused it. |
| 57  | Measure whether the factory earned its keep | Compare time, interruptions, and corrections on two small tickets.     |

## Tool references

| Topic                     | Lesson              | Maintainer                                                                                                                                                                                                           |
| ------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Models and effort         | Days 1 and 35       | Anthropic’s [platform model lineup](https://platform.claude.com/docs/en/models/overview) and [Claude Code model settings](https://code.claude.com/docs/en/model-config).                                             |
| grill-me and Wayfinder    | Days 3 and 27       | [Matt Pocock’s skill collection](https://github.com/mattpocock/skills) and [Wayfinder source](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/wayfinder/SKILL.md).                       |
| i-have-adhd               | Day 4               | [ayghri’s skill repository](https://github.com/ayghri/i-have-adhd).                                                                                                                                                  |
| Project skills and memory | Days 12, 14, and 26 | Anthropic’s [skills reference](https://code.claude.com/docs/en/skills) and [memory reference](https://code.claude.com/docs/en/memory).                                                                               |
| Ship workflows            | Day 25              | Anthropic’s [native /ship command](https://code.claude.com/docs/en/ship-command) and [Garry Tan’s gstack](https://github.com/garrytan/gstack). The exercise ends with a local draft.                                 |
| Mods                      | Day 28              | Anthropic’s [mods overview](https://code.claude.com/docs/en/plugins/mods/overview) and [token-weather sample source](https://github.com/anthropics/claude-code-playground/tree/main/claude-code/mods/token-weather). |

## Visual evidence

Lesson figures supplement a step, decision, or observable result. The practice figures show real CLI output from the synthetic project, a local Claude Code plugin validation, and the task-list app in its corrected state. Worked notes are marked as local example artifacts in their captions. The refresher captures date from December 2026.

The first part of the track shows setup, permission decisions, branch status, and a narrow diff with a passing check. The archive sequence shows the bad count, the controlled experiment, the failing and passing checks, and what a missing regression test looks like. Later figures show PR evidence, the helper's complete and partial inputs, a session handoff, worktree separation, and the demo state.

For recaptures, use the existing PNG ID and verify its dimensions against the screenshot registry. Keep the text of the lesson sufficient to complete the exercise without opening the image.
