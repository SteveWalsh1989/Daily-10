# Daily 10 QA practice project

Test one notification preference from Save through reload, use the observed attempts to classify the run, and evaluate a model-assisted handoff.

## Start with the fixtures

Open a terminal in this folder with Node.js 20 or later.

```sh
node qa-bot.mjs verify
node qa-bot.mjs report pass
node qa-bot.mjs report regression
node qa-bot.mjs report flaky
node qa-bot.mjs report inconclusive
```

The acceptance criterion is that turning on **Weekly activity summary** and saving keeps it checked after reload. The bundled packets contain synthetic test data.

| Scenario     | Expected observations                                                         | Bot outcome  |
| ------------ | ----------------------------------------------------------------------------- | ------------ |
| Pass         | First attempt returns HTTP 200 and checkbox stays checked                     | Pass         |
| Regression   | Both attempts return HTTP 200 and checkbox is unchecked after reload          | Regression   |
| Flaky        | The first attempt returns 503. The retry returns 200 and the setting persists | Flaky        |
| Inconclusive | Practice environment is marked unavailable and the check is skipped           | Inconclusive |

## Run the browser test

```sh
npm ci
npx playwright install chromium
npm run browser -- --list
npm run browser -- --project=pass
node qa-bot.mjs report pass evidence/pass.json
```

Playwright starts the app on `http://127.0.0.1:4174` and creates a fresh browser context for each attempt. When you run `npm run browser` with all four projects, the seeded regression fails both attempts and exits nonzero. A flaky retry and an intentionally skipped project also appear. The exercise expects the generated runs to match the four rows above. Run the desired project immediately before reading its generated packet.

Use the trace path printed alongside a failure:

```sh
npm run trace -- test-results/preferences-keeps-the-weekly-summary-enabled-after-reload-regression/trace.zip
```

To explore manually, run `npm run demo` and visit `http://127.0.0.1:4174/`. Add `?fixture=regression` for the lost preference or `?fixture=flaky&attempt=0` for the Save error. Use a fresh private session or clear local storage to reset the setting. Stop the manual server before running Playwright. [Playwright installation and prerequisites](https://playwright.dev/docs/intro)

## Draft and review a handoff

```sh
node qa-bot.mjs prompt flaky
```

Read that output and paste it into your approved Claude session. Save the returned JSON object as `my-flaky-draft.json` and use the same packet for evaluation.

```sh
node qa-bot.mjs evaluate flaky my-flaky-draft.json
```

With Claude Code installed, you can optionally pipe the same synthetic packet into a tool-free print session. This sends the packet to your configured Claude service and can consume account usage.

```sh
node qa-bot.mjs prompt flaky | claude -p --tools "" --strict-mcp-config --disallowedTools "*" --no-session-persistence
```

The [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference) describes print mode, tool availability and session persistence.

The worked examples in `drafts/` are authored fixtures. Compare them if you’re practising offline, or use them to calibrate the rubric before you evaluate a live response.

```sh
node qa-bot.mjs evaluate flaky drafts/flaky-grounded.json
node qa-bot.mjs evaluate flaky drafts/flaky-overconfident.json
```

The second command exits with code 1. The rubric checks the outcome, IDs and required fields. Review the meaning of each claim against its cited row and confirm that the next check addresses a real unknown. The QA reviewer owns the handoff and release decision.

To use generated evidence, pass the same file to both commands:

```sh
node qa-bot.mjs prompt flaky evidence/flaky.json
node qa-bot.mjs evaluate flaky my-flaky-draft.json evidence/flaky.json
```

`evidence/` contains the restricted attempt rows that feed the report. Raw screenshots, browser snapshots and request data can be present in Playwright’s separate `test-results/` and `playwright-report/` folders. Review any real-work excerpts before sharing them.
