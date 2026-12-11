In a disposable project, create `check-status.txt` with one line, `pending`. It stands in for a slow CI job. In interactive Claude Code start a fixed-interval loop with the prompt below. Keep the session open. [Claude Code scheduling](https://code.claude.com/docs/en/scheduled-tasks)

::: prompt Monitor the practice check
/loop 1m Read check-status.txt. While pending, wait for the next check. On failed or passed, report the observed line once and cancel this scheduled check. Leave the file unchanged.
:::

After the first read, change the file yourself to `failed: archived task counted as open`. Wait for the report. Ask Claude to list scheduled tasks and confirm this loop is gone. If it remains, ask it to cancel the check by name and list again. Save the observation and the stop condition.

::: takeaway
A monitoring loop needs an observable terminal state and a way to confirm that polling stopped.
:::
