---
day: 25
title: 'Draft QA feedback in your voice'
estimatedMinutes: 10
focus: 'Communication'
---

QA feedback needs to be precise and constructive. You are often communicating risk, not just reporting defects. Teaching Claude your style helps it draft comments that keep evidence, blocker status, and recommended next steps clear.

Today you will teach Claude your style for bug comments, release notes, and test feedback.

1. Gather two or three examples of QA feedback you would send.
2. Paste them into Claude.

::: prompt Paste this prompt and hit Enter
I want help drafting QA feedback in my voice.

Here are examples:

Example 1:
[paste feedback]

Example 2:
[paste feedback]

Example 3:
[paste feedback]

Extract my style. Cover tone, directness, how I describe risk, how I separate blockers from observations, and how I ask for help from developers or PMs.
:::

3. Correct the style guide.
4. Try it on a real finding.

::: followup Follow up with this
Using that style, draft feedback for this finding:

[paste finding, bug, release risk, or test failure]

Separate blocker, risk, evidence, and recommended next step.
:::

5. Edit before sending and feed your rewrite back.

You're done for the day. Tomorrow: building a small QA utility.

::: takeaway
Claude can help QA communication land better when it understands your tone and how you frame evidence.
:::
