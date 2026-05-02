---
day: 8
title: 'Install Claude Code'
estimatedMinutes: 10
focus: 'Tools'
---

So far, you have been using Claude as an advisor in a browser. That is useful, but it has limits. To become part of your development workflow, Claude needs to inspect files, run commands, and make edits in a local folder. Claude Code gives you that local loop, which is where the workflow starts to feel like real development instead of disconnected advice.

Today is about setup and troubleshooting. If something unexpected appears, do not burn time guessing. Screenshot it and ask Claude to explain what you are seeing so you can make the setup decision safely.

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
The durable skill is not knowing every setup screen. It is knowing how to stop, show Claude what you see, and ask for the safest next step.
:::
