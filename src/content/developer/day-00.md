---
day: 0
title: 'Set up your Claude coding workspace'
estimatedMinutes: 10
focus: 'Foundations'
---

Before you start, remove two sources of friction: unreliable Claude access and an unsafe repo. The rest of this track asks you to compare outputs, work in a real codebase, and eventually let Claude read and edit files. If you are fighting message limits or wondering what data is safe, the practice turns into setup anxiety instead of better engineering judgment. The free tier is useful for testing, but a paid Claude plan or your company's Claude access through Anthropic, AWS Bedrock, or GCP Vertex is a better fit for this program.

::: screenshot shared/claude-ai/usage-limits

This track uses Claude.ai for browser work and Claude Code for local development. The point is not tool loyalty. The point is to practice the habits that make AI-assisted development safer: define good before asking for code, control the context, set boundaries, and verify the result.

::: screenshot shared/claude-ai/empty-prompt

1. Confirm you can sign in to claude.ai in the browser.
2. Check whether your company already provides Claude access. If it does, use that account and follow your company policy.
3. Pick one repo you can safely use during this program. A real side project is ideal. If work policy allows it, a small internal repo is even better. Avoid anything with secrets, customer data, production credentials, or unreleased strategy.
4. Create a scratch branch or fork for the exercises. You should be able to throw away changes without stress.
5. Create a short note somewhere you can keep open during the program:

::: prompt Copy this into your notes
Program repo: [repo name]
Main language/framework: [language and framework]
How to run tests: [test command]
How to run lint/typecheck: [lint or typecheck command]
What I must not touch: [sensitive files or areas]
:::

You're done for setup. Tomorrow: choosing the right model for the job.

::: takeaway
Start by removing access, safety, and repo-choice friction. The rest of the track works better when you can focus on the engineering workflow.
:::
