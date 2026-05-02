---
day: 0
title: 'Set up your Claude coding workspace'
estimatedMinutes: 10
focus: 'Foundations'
---

Before you start, make sure you have Claude access that can support real practice, not just a few short messages. This setup matters because the rest of the track asks you to compare outputs, work in a real repo, and let Claude read and edit files. If access or repo boundaries are unclear, every later exercise becomes slower or riskier. The free tier is useful for testing, but a paid Claude plan or your company's Claude access through Anthropic, AWS Bedrock, or GCP Vertex is a better fit for this program.

::: screenshot shared/claude-ai/usage-limits

This track is built around Claude.ai for browser work and Claude Code for local development. You will learn habits that transfer to other tools later: defining good, controlling context, setting boundaries, and verifying output. The exercises use Claude specifically so you can build one clear workflow before generalizing it.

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
