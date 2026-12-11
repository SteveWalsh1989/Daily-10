# Product Designer curriculum

The 40 lessons follow the same Roomline project. A member with a confirmed Studio B booking tries to move from 10:00 to 13:00. The selected time is taken before the change saves. The baseline traps the member behind a generic message, while the recovery variant preserves the original booking and makes the remaining alternatives available.

## Curriculum map

| Day | Practice and observable result                                                   | Main evidence                  |
| --- | -------------------------------------------------------------------------------- | ------------------------------ |
| 0   | Run the conflict and capture the message and original booking.                   | S-01, S-03                     |
| 1   | Compare a general critique with a three-criterion review.                        | S-03                           |
| 2   | Turn a scoped brief into a specific question for interaction evidence.           | Brief, S-03                    |
| 3   | Choose between improving copy and also offering a direct retry.                  | R-02                           |
| 4   | Rank the loss of the original booking and verify cancellation locally.           | Brief, R-03 B2                 |
| 5   | Apply the same review standard to the baseline and recovery screens.             | S-03, S-04                     |
| 6   | Ask the same scoped question with a frame screenshot or approved Figma link.     | S-02                           |
| 7   | Record one observation and one unresolved interpretation.                        | R-05 N1, S-03, R-03 B1         |
| 8   | Index the brief, conflict screens, and behavior log for a new reviewer.          | Brief, R-01, R-03              |
| 9   | Convert a spoken walkthrough into a verified action and result.                  | R-03 B1                        |
| 10  | Synthesize two traceable themes and keep the counterexample.                     | R-02                           |
| 11  | Map the point where the baseline loses in-place recovery.                        | R-03 B1/B2/V1/V2               |
| 12  | Run a time-boxed keyboard check and record where focus lands.                    | R-04                           |
| 13  | Save a verified result, open check, and next action.                             | R-03 and R-04                  |
| 14  | Route two synthetic design requests to evidence or a decision.                   | R-05 N2/N3                     |
| 15  | Draft a decision request that fits the product lead's role.                      | R-05 N6, R-03 V2/V3            |
| 16  | Ground the member's task, constraint, and fallback in evidence.                  | Brief, R-02                    |
| 17  | Write a four-line update with one evidence-backed decision request.              | R-03 V1–V3, R-04               |
| 18  | Correct an overstatement about the keyboard check.                               | R-04, R-05 N5                  |
| 19  | Draft a disclosure that identifies AI assistance and human checks.               | Learner's review, S-03, R-03   |
| 20  | Extract a reusable recovery check from different evidence types.                 | R-01, R-03, R-04               |
| 21  | Compare one repeatable support task with one design judgment.                    | Learner notes, R-03            |
| 22  | Specify the assistant's inputs, finding, and handling of missing evidence.       | Brief, R-01                    |
| 23  | Invoke the project-local skill or run its browser-only equivalent.               | Skill, brief, R-03             |
| 24  | Challenge the assistant using only still images, then check focus independently. | R-01, S-07, R-04 K2            |
| 25  | Draft a frame comment with a runnable acceptance check.                          | S-03, R-05 N4                  |
| 26  | Build a spreadsheet check for missing evidence references.                       | R-03 V2, S-04                  |
| 27  | Repeat the replacement acceptance check and retain a reproducible result.        | R-03 V2                        |
| 28  | Give a new reviewer a handoff they can use in a fresh session.                   | Practice pack, R-03, skill     |
| 29  | Demo baseline conflict, successful retry, and cancellation using synthetic data. | S-03–S-06, R-03                |
| 30  | Choose a real flow, its consequential state, and a review date.                  | Learner's own approved example |

### Week 6

Make scoped interface changes and stress them with real content.

| Day | Practice                                                 | Result to check                                                            |
| --- | -------------------------------------------------------- | -------------------------------------------------------------------------- |
| 31  | Write a designer's CLAUDE.md for UI changes              | Test workspace guidance against a local edit and a booking-policy request. |
| 32  | Fix the Roomline conflict message                        | Repair conflict copy and complete the recovery flow at 15:00.              |
| 33  | Trace a Figma value to an existing token                 | Trace a rendered button colour to the existing semantic token.             |
| 34  | Choose between a local fix and a shared component change | Find which consumers would change before choosing a CSS selector.          |
| 35  | Harden a screen against real content                     | Verify a narrow recovery panel with long names and translated copy.        |

### Week 7

Reproduce review states, verify keyboard access, and check for design drift.

| Day | Practice                              | Result to check                                                           |
| --- | ------------------------------------- | ------------------------------------------------------------------------- |
| 36  | Make a design review reproducible     | Make a before-and-after capture another reviewer can reproduce.           |
| 37  | Review what happens to keyboard focus | Verify the keyboard focus destination after a simulated booking conflict. |
| 38  | Build a /design-diff skill            | Use a planted narrow-screen regression to evaluate a design review skill. |
| 39  | Run a monthly design drift check      | Compare the implemented flow with its reference and classify differences. |

## Practice materials

- Prototype source and evidence live under `examples/designer-studio-booking/`. The standalone HTML, CSS, and JavaScript allow learners to run it offline without package installation.
- The archive at `public/practice/designer-studio-booking.zip` includes the source, brief, synthetic notes, observed prototype behavior, seven named screen captures, and a project-local skill. Source control stores the skill at `skill/SKILL.md`. The archive installs it at `.claude/skills/design-review/SKILL.md`.
- Visual evidence S-01 through S-07 records specific visible states. R-03 records the actual prototype transitions and R-04 records the keyboard path. R-02 is synthetic research. A screen-reader announcement, production booking state, and feedback from real users remain unverified.
- The supplementary figures are browser captures of the supplied evidence and worked review examples, rendered with Roomline typography for readable crops. Day 23 shows the shipped skill file and its invocation. Figures reuse exact source IDs where they are needed for a lesson.

## Capturing and packaging

Run `scripts/capture-designer-screenshots.cjs` on a GitHub-hosted Ubuntu runner with Playwright, Chromium and the repository dependencies available. The capture checks the baseline conflict, Recovery variant keyboard path, both confirmations, and narrow viewport before rendering the figures. Use PNG dimensions from the capture manifest when editing the screenshot registry.

Run `scripts/package-designer-practice.sh` from the repository root after capturing the seven prototype screens. Use the same images in the public screenshot directory and the downloadable pack to keep evidence IDs consistent.
