Prepare a five-minute demo in which someone can tell where the test ends and the reviewed interpretation begins.

1. Run `node qa-bot.mjs report pass` as your baseline. Follow it with the regression, flaky and inconclusive reports. For each, explain what changed in the evidence.
2. Open the network view for the regression trace, or point to the trace screenshot from Day 11. Explain how a successful Save response can coexist with an unchecked preference after reload.
3. Show the overconfident draft and its failed evaluator output. Finish by opening the grounded handoff and naming one detail a person still has to verify.

::: screenshot qa/regression-report

::: prompt Rehearse a five-minute QA demo
Here is my QA demo outline:

[paste your outline]

Find the first place I imply more coverage than the local test established. Suggest one short sentence that explains the evidence boundary while keeping the demo moving.
:::

Use the synthetic fixtures and the worked draft if your browser or Claude account is unavailable during the demo.

::: takeaway
Demonstrate the evidence, the verdict and the human review together so the audience can see the boundaries of each.
:::
