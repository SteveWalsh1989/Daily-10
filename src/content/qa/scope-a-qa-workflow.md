Write a contract for the small bot you’ll run tomorrow. It should classify one check using completed attempt evidence and make its evidence available for triage.

1. Write four inputs in `notes/bot-contract.md`: pass, regression, flaky and inconclusive. For each, outline what must appear in the evidence. A valid pass contains a first passing attempt with HTTP 200 and a checked preference after reload.
2. Open one fixture and list the bot’s exact inputs: run completeness, attempt order, result status, Save response status and the observed checkbox state.
3. Write the output: contract, outcome, run completeness and evidence IDs. Make a missing or invalid packet produce an inconclusive outcome.

::: prompt Find a gap in my bot contract
Review this QA bot contract:

[paste your draft contract]

Propose one edge case where a weak classifier might report a pass. State the minimum evidence required to avoid it and what outcome the bot should return if that evidence is absent.
:::

Use an incomplete or skipped run as your first edge case. That gives you a concrete result to verify tomorrow.

::: takeaway
A narrow bot contract makes it easy to check whether the classification follows the recorded inputs.
:::
