Compare two recurring jobs from your week and choose one you can verify. For example, turning test output into a PR evidence line happens often and has a visible input and expected output. Automatically resolving review threads changes a shared record and needs human judgement.

::: prompt Rank two jobs for automation
Compare [first recurring job] and [second recurring job] for frequency, ability to check the result, and side effects. Choose one small step to automate. Give one realistic input, its expected output, and a reason to stop for a person.
:::

Keep the result as one input-output example for Day 29. A saved prompt, a local script, or a Claude Code skill can each be enough depending on where the job runs.

### Inspect a Claude Code mod

A mod is a plugin whose JavaScript or TypeScript runs inside Claude Code. It can change the interface or react to events in the session. Anthropic's sample `token-weather` draws a context forecast above the prompt. Read its source to identify the interface event it handles and the information it displays. [Anthropic's token-weather example](https://github.com/anthropics/claude-code-playground/tree/main/claude-code/mods/token-weather)

With a local copy and Claude Code 2.1.287 or later, run `claude plugin validate ./token-weather` from the directory above the mod. It lists hooks and API calls without loading the mod. Compare the output against the source before deciding whether it belongs in your setup. Mods run with your account's permissions. [Claude Code mods documentation](https://code.claude.com/docs/en/plugins/mods/overview)

::: screenshot developer/mod-validation

After inspecting the source, [try the mod for a single session](/developer/week/7#day-43) and compare the forecast with `/context`.

::: takeaway
Start with a checkable task. Inspect a runtime extension's source and access before you choose to load it.
:::
