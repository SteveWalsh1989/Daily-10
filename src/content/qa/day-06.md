---
day: 6
title: 'Set up Playwright with Claude'
estimatedMinutes: 10
focus: 'Tools'
---

Playwright is useful for QA because it can automate browser flows, take screenshots, record traces, inspect locators, and run tests across browsers. Today you will set up or inspect a Playwright workspace. The value is learning the setup through inspection first, so you know what exists before installing packages or changing test infrastructure.

Use a local demo app, staging-safe repo, or existing test repo. Do not point automation at production unless your team already supports that.

1. Open Claude Code in the test repo or demo app.
2. Ask it to inspect first.

::: prompt Paste this in Claude Code
Inspect this repo without changing files.

Tell me:

- Whether Playwright is already installed
- Where tests live
- How tests are run
- Whether there is a Playwright config
- What command I should use for a safe smoke test
- What you would need before adding a new test
  :::

3. If Playwright is not installed, ask for a setup plan before editing.

::: followup Follow up with this
Playwright is not set up yet. Propose the smallest safe setup for this repo, including install command, config, folder structure, and one smoke test. Do not edit files until I approve.
:::

4. If setup errors appear, screenshot or paste the exact error.

::: followup Follow up with this
This setup error appeared:

[paste error]

Explain what it means and the safest next step.
:::

You're done for the day. Tomorrow: writing your first tiny Playwright check.

::: takeaway
Use Claude to inspect the test setup before installing or changing anything. Playwright is powerful, but setup should stay intentional.
:::
