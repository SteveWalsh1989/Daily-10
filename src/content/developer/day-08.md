---
day: 8
title: 'Install Claude Code'
estimatedMinutes: 10
focus: 'Tools'
---

So far, Claude has mostly been an advisor. That is useful, but local development needs more than advice: file inspection, commands, diffs, edits, and verification. Claude Code gives you that local loop.

Today is about getting the tool running without guessing through setup screens. If something unfamiliar appears, show it to Claude and make the next step deliberately.

1. Install Claude Code. Follow the instructions at <https://docs.claude.com/en/docs/claude-code>.
2. Sign in with the same account you used in the browser.
3. Open your safe repo or scratch repo from Day 0 in Claude Code.
4. Confirm Claude Code can see the files in that folder.
5. If you hit an unfamiliar installer, permission prompt, terminal error, or setup page, use this move:

::: prompt Paste this with a screenshot
I'm setting up Claude Code for a local development repo. I hit this screen/error and I do not want to guess.

First, tell me what I am looking at.
Then tell me what decision I need to make.
Then walk me through the safest next step.

Assume I am a developer, but I have not seen this specific setup flow before.
:::

6. Once setup is complete, ask Claude Code to inspect the repo without editing anything.

::: prompt Paste this in Claude Code
Inspect this repo without changing files. Tell me:

- The main framework and language
- How the app appears to run
- How tests, lint, or type checks appear to run
- The first files you would read before making a small UI or utility change
  :::

You're done for the day. Tomorrow: setting permissions and boundaries before Claude Code does real work.

::: takeaway
You do not need to recognize every setup screen. The durable habit is stopping, showing Claude what you see, and choosing the next step deliberately.
:::
