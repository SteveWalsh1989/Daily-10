---
day: 23
title: 'Build the first QA workflow'
estimatedMinutes: 10
focus: 'Tools'
---

Today you will build the first version of the QA workflow you scoped yesterday. Keep it practical and testable. The value is proving the workflow produces evidence you can inspect, not just another pass/fail result.

1. Open the relevant repo or QA workspace.
2. Paste the build brief.

::: prompt Paste this in Claude Code
Build the first version of this QA workflow:

[paste build brief]

Rules:

- Inspect existing test or workspace patterns first.
- Keep the first version small.
- If using Playwright, prefer stable locators and focused assertions.
- Collect useful evidence such as screenshot, trace, log, or report when appropriate.
- Run the targeted command after building.
  :::

3. Review the plan before edits.
4. Let Claude build it.
5. Run it on a real or safe target.
6. Paste back the result.

::: followup Follow up with this
This is what happened when I ran it:

[paste output, failure, trace notes, or screenshot description]

Diagnose before changing anything. What is the smallest fix?
:::

You're done for the day. Tomorrow: improving the workflow from real failure.

::: takeaway
The first QA workflow should produce evidence you can inspect, not just a pass/fail signal.
:::
