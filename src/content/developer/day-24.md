---
day: 24
title: 'Turn the fix into a note'
estimatedMinutes: 10
focus: 'Implementation'
---

Fixes disappear into git history unless you write down what you learned. Today you will turn a debugging session into a short engineering note that future you or a teammate can use. The value is not documentation for its own sake; it is preserving the symptom, root cause, failed paths, and verification while the details are still fresh.

This is especially useful for flaky tests, confusing framework behavior, production incidents, and "we should remember this" moments.

1. Open the chat or terminal history from a recent debugging session.
2. Paste the important parts into Claude.

::: prompt Paste this prompt and hit Enter
Turn this debugging session into a short engineering note.

Raw notes:
[paste logs, commands, failed hypotheses, and final fix]

Write:

- Symptom
- Root cause
- What we tried that did not work
- Final fix
- How to verify it
- What to watch for next time

Keep it factual and concise.
:::

3. Read the note. Correct any overconfident wording.
4. Ask where it should live.

::: followup Follow up with this
Where should this note live so it is useful later? Give me the best option for a repo doc, an issue comment, a PR comment, or a team note. Explain the tradeoff.
:::

5. Save it in the appropriate place if it is useful.

You're done for the day. Tomorrow: generating edge cases before writing tests.

::: takeaway
Claude can turn messy debugging into durable team knowledge, but you must keep the note grounded in confirmed facts.
:::
