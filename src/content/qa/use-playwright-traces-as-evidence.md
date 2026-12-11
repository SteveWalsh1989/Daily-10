Use Trace Viewer to inspect the specific action that failed and the UI around it. The practice configuration retains traces for failed attempts.

1. Run `npm run browser -- --project=regression`. The expected exit is nonzero. Near the failure, Playwright prints a path to `trace.zip`.
2. Run `npm run trace -- path/to/trace.zip`, substituting the path from the failure output. Pick the original attempt to match evidence `A1`.
3. In the action list, select the failed `toBeChecked` assertion and look at the page after reload. Compare it to the earlier Save and status steps.

::: screenshot qa/regression-trace

4. Record the first point where the observed result diverges from the contract. If you cannot run Trace Viewer, use the screenshot and `node qa-bot.mjs report regression`.

::: prompt Extract a trace-backed fact
Here is an approved excerpt from a synthetic trace:

[paste one action, its visible result and the assertion]

Name one supported observation, identify the step that supports it and state one question the trace cannot answer.
:::

Traces can contain page snapshots and request data. Use the local viewer and share a reviewed excerpt. See [Playwright’s Trace Viewer guide](https://playwright.dev/docs/trace-viewer-intro).

::: takeaway
A trace turns a failed assertion into an inspectable point in the user journey.
:::
