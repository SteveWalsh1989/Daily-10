---
day: 31
title: 'Draft code review feedback in your voice'
estimatedMinutes: 10
focus: 'Communication'
---

Code review is one of the highest-leverage places to use Claude carefully. The goal is not to outsource judgment. The goal is to turn your judgment into clearer, faster feedback. This is valuable because tone and precision affect whether feedback lands as useful engineering guidance or noise.

Today you will teach Claude how you want review comments to sound, then test whether it can draft feedback that still reflects your standards.

1. Find two or three review comments you have written or would be willing to send.
2. Paste them into a new chat.

::: prompt Paste this prompt and hit Enter
I want help drafting code review feedback in my voice.

Here are examples of review comments I would send:

Example 1:
[paste comment]

Example 2:
[paste comment]

Example 3:
[paste comment]

Extract my review style. Cover tone, directness, structure, when I ask questions, when I make recommendations, and how I explain risk.
:::

3. Correct anything that is not how you want to show up in review.
4. Try it on a real diff or small code excerpt.

::: followup Follow up with this
Using that style, draft review feedback on this code. Separate true blockers from suggestions.

[paste code or diff]
:::

5. Edit the draft before you send anything. If you rewrite it heavily, feed that back.

::: followup Follow up with this
I rewrote your draft like this:

[paste rewrite]

What should you change about the review style guide to get closer next time?
:::

You're done for the day. Tomorrow: cleaning up a Claude-assisted diff before PR readiness.

::: takeaway
Claude can draft review comments faster, but your engineering judgment and accountability stay in the loop.
:::
