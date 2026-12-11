In local Claude Code, run `/insights` and inspect the recent session report. Pick two instances where you had to supply the same correction. If there is little history, use two saved handoffs that omit the test result. [Claude Code command reference](https://code.claude.com/docs/en/commands)

::: prompt Find the common cause
Compare [two corrected exchanges]. Quote the repeated correction, locate the missing information in our workflow, and propose one change I can test on the next ticket.
:::

If both sessions guessed the check, point `CLAUDE.md` to the verified command. If the command ran but the result disappeared, change the handoff template instead. Count how often you repeat the correction over the next two tickets.

::: takeaway
Put a correction at the step where the information first went missing.
:::
