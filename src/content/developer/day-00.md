---
day: 0
title: 'Set up your Claude coding workspace'
estimatedMinutes: 10
focus: 'Foundations'
---

Before you start, make sure you have a Claude plan that can work for more than a few short messages. The free tier is useful for testing, but this program asks you to compare outputs, work in a real repo, and let Claude read and edit files. A paid Claude plan (or your company's Claude access via Anthropic, AWS Bedrock, or GCP Vertex) is enough.

::: screenshot shared/claude-ai/usage-limits

This track is built around Claude.ai for browser work and Claude Code for local development. The habits you learn — defining good, controlling context, verifying output — transfer to other tools later, but every exercise is written for Claude specifically.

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
Start with a safe repo, clear boundaries, and enough Claude access that the tool does not become the bottleneck.
:::
