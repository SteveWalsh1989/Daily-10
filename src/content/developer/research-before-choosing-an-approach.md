Pick one claim that affects whether you can use the proposed approach. For the practice task list, check how the installed Node version runs a `.ts` import from a test.

::: prompt Identify one claim to verify
Here is the proposed approach and my environment: [proposal and version]. Identify the compatibility claim most likely to change the plan. Tell me the primary source or small local check I should use to confirm it.
:::

For the practice project, check `node --version` against the requirement in the practice README and run `node --test task-count.test.mjs`. The command's result verifies the actual setup you have. If you're considering a different tool or API, use documentation for the version in your repo and run a small check when possible.

Add one line to your brief recording what you checked and how it affected the decision.

::: takeaway
Verify consequential claims against the actual version, repo, or behaviour before choosing a plan.
:::
