---
day: 26
title: 'Build a small PM utility'
estimatedMinutes: 10
focus: 'Tools'
---

Not every useful Claude build is a big workflow. Sometimes you need a small utility: a RICE calculator, release-note formatter, customer-quote tagger, roadmap table cleaner, interview-question generator, or CSV summarizer. Small utilities are valuable when they remove recurring friction without pretending to make product decisions for you.

Today you will build one simple utility.

1. Ask Claude for ideas based on your work.

::: prompt Paste this prompt and hit Enter
Based on my PM work, suggest five small utility tools that would save me time.

Examples:

- RICE or impact-effort calculator
- Customer quote tagger
- Release note formatter
- Launch checklist generator
- Experiment readout summarizer

For each idea, explain when I would use it and what input it needs.
:::

2. Pick one.
3. Ask for the simplest implementation.

::: followup Follow up with this
Build the simplest useful version. It can be a saved prompt, markdown template, spreadsheet structure, or local file workflow. Do not over-engineer it.
:::

4. Try it on real or sanitized input.
5. Save it in a `toolkit/` folder or equivalent.

::: followup Follow up with this
Create a simple toolkit note listing this utility, when to use it, and the input it expects.
:::

You're done for the day. Tomorrow: adding a weekly improvement loop.

::: takeaway
Small utilities are worth building when they remove friction from recurring PM chores.
:::
