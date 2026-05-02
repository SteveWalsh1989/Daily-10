---
day: 15
title: 'Turn an issue into a repro'
estimatedMinutes: 10
focus: 'Implementation'
---

Bug reports often arrive as symptoms: "the page freezes", "the button does nothing", "it broke after the refactor." Claude can help you turn that into a concrete reproduction before you chase fixes. This saves time because a clear repro separates what is known from what still needs evidence.

Today you will use Claude as a triage partner, not an implementer, so the next coding step starts from confirmed behavior instead of guesswork.

1. Find a real or fictional bug report.
2. Open claude.ai in the browser, or open Claude Code in the repo.

::: prompt Paste this prompt and hit Enter
Here is a bug report:

[paste issue, support note, or rough symptom]

Help me turn it into a useful developer reproduction. I want:

- A clarified expected behavior
- A clarified actual behavior
- The smallest set of steps to reproduce
- Likely affected surfaces
- Questions I should ask before coding
- Logs, screenshots, or data that would be useful

Do not suggest a fix yet.
:::

3. Read the result. Add any missing context you know.

::: followup Follow up with this
Given the extra context, rewrite this as a concise issue comment a developer could act on. Keep fix ideas separate from confirmed facts.
:::

4. If you are in a real repo, ask what files it would inspect first.

::: followup Follow up with this
If you were debugging this in the repo, what files would you inspect first and why? Do not edit anything.
:::

5. Save the refined reproduction somewhere useful.

You're done for the day. Tomorrow: writing the failing test before asking for the fix.

::: takeaway
A good reproduction is often half the fix. Use Claude to separate symptoms, facts, assumptions, and next evidence.
:::
