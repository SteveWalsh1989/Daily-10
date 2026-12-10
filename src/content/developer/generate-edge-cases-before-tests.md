Choose a case that proves the reported behaviour is wrong. In the practice task list, the starter test already covers an open task and a completed task. Add archived status to the proposed test cases.

::: prompt Select a regression case
Expected behaviour: [rule]. Existing coverage: [what is checked]. Propose up to three meaningful inputs with expected results, then pick the one that would fail on the reported bug. Explain what it proves.
:::

For the practice task list, use one open task and one archived task and expect `1`. A second useful case is an archived-only list, which should return `0`. Pick the first case for tomorrow's test so the failure can be traced to a single input difference.

::: takeaway
Pick edge cases that expose a real product mistake and give the test a precise expected result.
:::
