---
day: 2
title: 'Choose the right Claude surface'
estimatedMinutes: 10
focus: 'Tools'
---

Claude is not one workspace. Claude.ai, Claude Code, saved prompts, slash commands, and approved integrations all change what Claude can see and do. Picking the surface first prevents a common waste of time: trying to solve file-and-command work in a browser chat, or using a local agent when you only needed a quick comparison.

Today you will build a short decision rule for where each kind of developer task belongs.

1. Note which Claude surfaces you can use. At minimum that's claude.ai (browser) and Claude Code (terminal). Add any company-approved integrations on top — Claude in Slack, an IDE plugin, scripts that call the API, etc.
2. Ask Claude to classify the surfaces by job.

::: prompt Paste this prompt and hit Enter
I want to choose the right Claude surface for developer work.

The surfaces I have access to are:

[your approved Claude surfaces]

Build a practical guide for when to use:

- Claude.ai in the browser
- Claude Code in the terminal
- A saved prompt, slash command, script, or workflow file

Cover which surface is best for thinking, comparing outputs, inspecting repo files, running commands, editing code, reviewing diffs, and building repeatable workflows.
:::

3. Ask for a short decision rule.

::: followup Follow up with this
Reduce this to a decision tree I can use before starting a task. Keep it short and developer-specific.
:::

4. Save the decision tree.
5. Pick one task from your normal work and decide which surface you would use.

You're done for the day. Tomorrow: asking Claude to define good before asking for code.

::: takeaway
Match the surface to the work. Use browser chat for thinking and comparison; use Claude Code when files, commands, diffs, and verification matter.
:::
