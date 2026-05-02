---
day: 3
title: 'Research before recommending'
estimatedMinutes: 10
focus: 'Context'
---

PMs make better decisions when they look beyond the loudest internal opinion. Claude can help gather patterns, comparable examples, and common failure modes before you choose a path. That extra step is useful because it turns a recommendation into something you can challenge, explain, and adjust as evidence changes.

Today you will ask Claude to research first, then recommend.

1. Pick a product decision. Use a real one if safe, or use this example: whether to require teams to adopt a new onboarding flow.
2. Open two browser tabs.

::: tab Tab 1

::: prompt Paste this prompt and hit Enter
I'm a [your job title] at [where you work]. We are considering a major onboarding redesign that would require existing customers to relearn part of the product. What should we do? Do not ask follow-up questions.
:::

3. Switch to Tab 2.

::: tab Tab 2

::: prompt Paste this prompt and hit Enter
I'm a [your job title] at [where you work]. We are considering a major onboarding redesign that would require existing customers to relearn part of the product.

Before recommending what to do, research the decision space. What have companies learned from major onboarding changes, what tends to go wrong, what signals should we collect, and what rollout patterns reduce risk?
:::

::: followup Follow up with this
Now use that research to recommend an approach. Include the decision, rollout, risks, and what evidence would change your mind.
:::

4. Compare the two recommendations.

You're done for the day. Tomorrow: checking Claude's output when the stakes are high.

::: takeaway
Ask Claude to ground recommendations in outside patterns and failure modes before it jumps to advice.
:::
