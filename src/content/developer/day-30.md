---
day: 30
title: 'Improve it with a self-review'
estimatedMinutes: 10
focus: 'Delivery'
---

The first version of a tool is a draft. Today you will make Claude critique its own work, then you will add your own judgment. The value comes from testing against real usage, where confusing output, missing context, and edge cases become easier to see.

This is where the tool starts becoming yours instead of a generic output.

1. Open the tool from yesterday.
2. Run it on a real example.
3. Paste the result into Claude.

::: prompt Paste this prompt and hit Enter
Here is the tool we built and a real result from using it:

[paste tool description and output]

Review it critically:

- What did it do well?
- What is confusing?
- What would make the output more useful?
- What edge cases are likely to fail?
- What should stay out of scope?

Then suggest the one highest-value improvement.
:::

4. Add your own feedback. Be specific about what felt off.

::: followup Follow up with this
My feedback is:

[paste your feedback]

Update the improvement recommendation. Keep it to one change unless two are tightly connected.
:::

5. If the improvement is worth it, ask Claude Code to make only that change.
6. Try the tool again.

You're done for the day. Tomorrow: teaching Claude to draft review feedback in your voice.

::: takeaway
Iterate from real usage. Claude's self-review is useful, but your judgment decides which improvement matters.
:::
