Find the first actionable failure in one CI job. Use a sanitized log from an approved repo or this practice excerpt from the Node test reporter:

```text
✖ excludes archived tasks when counting open tasks
AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
2 !== 1
ℹ pass 2
ℹ fail 1
```

::: prompt Triage the first actionable failure
Read [failing step and short log excerpt]. Identify the first application or test failure, quote the line that proves it, and suggest one safe command to reproduce it. Separate any setup or version difference I still need to check. Keep the investigation read-only.
:::

For the sample, reproduce it with `node --test task-count.test.mjs` and the regression fixture from Day 18. Check the CI job's working directory and runtime if your local result differs. Keep the failing assertion and environment detail together before deciding what to fix.

::: screenshot developer/archived-task-failing-test

Try the [session-scoped CI monitoring exercise](/developer/week/9#day-54) for polling, or the [optional Channels lab](/qa/week/7#day-40) to receive a synthetic result in an open session.

::: takeaway
Follow the first actionable assertion back to a reproducible check and verify any environment difference before changing code.
:::
