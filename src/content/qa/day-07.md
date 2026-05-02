---
day: 7
title: 'Write one tiny Playwright smoke test'
estimatedMinutes: 10
focus: 'Testing & Debugging'
---

Today you will write the smallest useful Playwright test. The goal is not broad coverage. The goal is to learn the loop: inspect, write, run, review trace or failure, adjust. A tiny smoke test gives you a safe way to practice automation judgment before adding larger regression coverage.

1. Open Claude Code in the Playwright-enabled repo.
2. Ask for a tiny smoke test.

::: prompt Paste this in Claude Code
Add one tiny Playwright smoke test for [page or flow].

Rules:

- Inspect existing test patterns first.
- Prefer stable user-facing locators such as role, label, or text.
- Do not use brittle CSS selectors unless there is no better option.
- Keep the test focused on one behavior.
- Run the targeted Playwright test after adding it.
  :::

3. Review the proposed file before allowing edits.
4. Run the test.
5. If it fails, ask for diagnosis before fixing.

::: followup Follow up with this
The Playwright test failed with this output:

[paste failure]

Diagnose the failure first. Is it an app issue, test data issue, locator issue, timing issue, or environment issue?
:::

You're done for the day. Next week, you will build a QA context folder and stronger testing routines.

::: takeaway
Start Playwright automation with one stable, focused smoke test and learn from the failure output.
:::
