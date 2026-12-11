Pick regression tests by the behaviour a change puts at risk. Consider a release that changes how saved notification preferences are read back.

1. List three candidates: verify persistence after reload, verify the Save confirmation text, and verify that bad request data returns 400.
2. Choose the smallest set that protects the change. Keep one browser test for the end-to-end persistence path. A direct API check can cover request validation when that contract is in scope.
3. Compare the passing and regression packet. Both feature HTTP 200. Only the persisted state differentiates them.

::: prompt Choose coverage for a risky change
This release changes how saved notification preferences are read back. Here are my candidate checks:

[paste your candidate checks]

Pick the check that should run first. For each additional check, say what distinct failure it catches and the lowest useful test layer.
:::

Write down one check you would leave out of the first pass and why.

::: takeaway
Choose a small set of checks that covers distinct failure modes and prioritises the changed behaviour.
:::
