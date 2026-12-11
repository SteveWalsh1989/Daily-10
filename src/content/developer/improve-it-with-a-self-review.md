Use the test-summary helper from Day 30, or review this flawed starting rule in chat: “If the fail count is missing, use zero.” A partial transcript containing only `ℹ pass 3` could then be reported as a successful run. Write your expected result before asking Claude: `Unknown test result`.

::: prompt Review the helper against a partial transcript
Inspect [helper code]. For a transcript containing only “ℹ pass 3”, identify whether the output can imply a green run. Show one local check and the smallest correction if it fails. Preserve the output for the original complete transcript.
:::

Try both inputs. You are done when the complete summary still says `3 passed, 0 failed` and the partial one prints `Unknown test result`. If you are reviewing in chat, check the proposed logic on paper and ask which line prevents the false green result.

::: screenshot developer/test-summary-missing-count

::: takeaway
Test the input that would produce a misleading success message before you trust a helper's output.
:::
