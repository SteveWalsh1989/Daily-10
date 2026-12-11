# QA curriculum

Learners test one notification-preferences flow, generate an evidence packet and evaluate a Claude-assisted handoff. The Node path runs with the bundled fixtures. The browser path adds a local web server, Chromium, attempt recording and traces. Claude can draft from the packet through a browser chat or Claude Code. The worked drafts support the same evaluation exercise offline.

| Day | Main exercise                                               | Evidence or artifact                           |
| --- | ----------------------------------------------------------- | ---------------------------------------------- |
| 0   | Extract the practice project and establish its baseline     | Six verification results                       |
| 1   | Specify a check that proves persistence                     | Acceptance contract                            |
| 2   | Give Claude two rows and the contract                       | Evidence-backed observation and open question  |
| 3   | Distinguish a failed request from a misleading success      | Hypothesis paired with a testable observation  |
| 4   | Identify false confidence across four outcomes              | Risk and escalation trigger                    |
| 5   | Rehearse a bug-report standard                              | Reproducible template and example              |
| 6   | Install Playwright and verify test discovery                | Four named browser projects                    |
| 7   | Run the smallest meaningful smoke test                      | First passing attempt and persisted state      |
| 8   | Index inputs and generated outputs                          | Evidence index                                 |
| 9   | Explore the failed Save from a user’s perspective           | Five-minute charter and observation            |
| 10  | Turn the synthetic regression into a bug report             | Steps, attempt IDs and observed impact         |
| 11  | Open Trace Viewer at the failed assertion                   | Trace-backed divergence point                  |
| 12  | Choose a role and accessible name for the locator           | One stable locator and targeted rerun          |
| 13  | Prioritise a QA pass around evidence that changes decisions | Short test plan and explicit deferral          |
| 14  | Connect outcomes to risk ownership                          | Release-risk tracker                           |
| 15  | Triage a 503 followed by a successful retry                 | Two observed facts and one testable hypothesis |
| 16  | Choose coverage for a risky change                          | Regression shortlist by test layer             |
| 17  | Locate the first failure before changing a test             | First failure, retry and diagnostic check      |
| 18  | Design a fixture that resets cleanly                        | Fixture card and reproducibility observation   |
| 19  | Exercise keyboard operation and Save feedback               | Focus and feedback observations                |
| 20  | Compare real API response bodies                            | Direct request observations                    |
| 21  | Assign responsibilities to runner, model and reviewer       | Automation decision boundary                   |
| 22  | Specify the four bot outcomes and the required evidence     | Bot contract                                   |
| 23  | Run the classifier and produce its triage prompt            | Fixture or generated packet and prompt         |
| 24  | Evaluate a model draft against known evidence               | Two scoring runs and human claim check         |
| 25  | Write a handoff in the tester’s own voice                   | Reviewed draft and next action                 |
| 26  | Verify that missing or partial packets stay inconclusive    | Negative check for false passes                |
| 27  | Change one part of the prompt or rubric and compare         | Before and after with a second fixture         |
| 28  | Have a peer rehearse the handoff                            | Runnable instructions                          |
| 29  | Explain all four outcomes and the rubric in a demo          | Synthetic capstone demonstration               |
| 30  | Choose a bounded real-work pilot                            | Four-week plan and review measure              |

### Week 6

Challenge false passes, isolate state, and select meaningful tests.

| Day | Practice                                          | Result to check                                                                 |
| --- | ------------------------------------------------- | ------------------------------------------------------------------------------- |
| 31  | Give Claude a QA contributor guide                | Document how to reset the fixture, run one scenario, and preserve its evidence. |
| 32  | Catch a test that passes for the wrong reason     | Prove that a green save check can miss a lost preference after reload.          |
| 33  | Diagnose a test that only fails in company        | Reproduce a shared-state failure by changing the order of two checks.           |
| 34  | Compare an agent's exploratory pass with your own | Replay an agent's finding and identify a path both exploratory passes missed.   |
| 35  | Build a /test-impact skill                        | Evaluate test selection on copy, persistence, and validation changes.           |

### Week 7

Trace bot evidence through CLI handoffs, visual review, and release decisions.

| Day | Practice                                              | Result to check                                                                  |
| --- | ----------------------------------------------------- | -------------------------------------------------------------------------------- |
| 36  | Use a known failure to check a QA bot                 | Trace a seeded regression through both attempts and the bot's handoff.           |
| 37  | Turn Claude CLI output into a checkable result        | Compare schema validation with evidence-based evaluation of a CLI response.      |
| 38  | Review a screenshot update before accepting it        | Distinguish a copy-only baseline from one that clips the retry action.           |
| 39  | Run a monthly flaky-test doctor                       | Verify first attempts after removing a seeded transient failure.                 |
| 40  | Optional lab: Receive a QA event in a running session | Follow a synthetic QA event into a running session using the local demo channel. |
| 41  | Give a release recommendation with one missing check  | Give a release recommendation that names an open recovery check.                 |

## Practice materials

- Example source and portable download live at `examples/qa-quality-bot/` and `public/practice/qa-quality-bot.zip`.
- Registered screenshots under `public/screenshots/qa/` show actual terminal output, the practice application and Playwright Trace Viewer.
- The [Playwright guides](https://playwright.dev/docs/best-practices) cover locator choice, retries, assertions and stable testing practices. The [accessibility guide](https://playwright.dev/docs/accessibility-testing) illustrates how automated scans complement manual assessment.
- The [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference) documents the optional print-mode workflow for synthetic packets.
