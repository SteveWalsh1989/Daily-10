---
day: 26
title: 'Build a small QA utility'
estimatedMinutes: 10
focus: 'Tools'
---

Small QA utilities can save a lot of time: test data generators, bug title cleaners, release-risk summarizers, locator reviewers, screenshot checklists, or test matrix builders. The value is removing repeated formatting or setup work while keeping quality judgment visible.

Today you will build one.

1. Ask Claude for ideas.

::: prompt Paste this prompt and hit Enter
Based on QA work, suggest five small utility tools that would be genuinely useful.

Examples:

- Test data matrix generator
- Bug report cleaner
- Playwright locator reviewer
- Release-risk summary builder
- Cross-browser checklist generator

For each one, explain when I would use it, what input it needs, and whether it should be a saved prompt, script, or Playwright helper.
:::

2. Pick one.
3. Build the simplest version.

::: followup Follow up with this
Build the simplest useful version. Do not over-engineer it. Include a short usage note and one example input.
:::

4. Try it.
5. Save it in a `qa-toolkit/` or `automation/` note.

::: followup Follow up with this
Create or update a QA toolkit note listing this utility, when to use it, expected input, and known limitations.
:::

You're done for the day. Tomorrow: adding a weekly improvement loop.

::: takeaway
Small QA utilities are worth building when they reduce repeat work without hiding quality judgment.
:::
