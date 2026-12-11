In a practice copy, add two stale instructions to `CLAUDE.md`: run `npm run verify-everything` and always report tests as passing. Check `package.json` first to confirm the command is missing. In Claude Code 2.1.283 or later, run `/doctor prompt-audit CLAUDE.md`. Plain `/doctor` checks setup. [Claude Code commands](https://code.claude.com/docs/en/commands)

::: prompt Verify a doctor finding
Check [audit finding] against the actual scripts and one recent test result. Propose the shortest correction that a new contributor could follow. Show the evidence for the change.
:::

Replace the stale command with `node --test task-count.test.mjs` and ask for the observed result. Start a fresh session on the archived-count example. Record the command it chose and the output it reported. Repeat the audit next month or after a toolchain change.

::: takeaway
An instruction audit earns its keep when the next session follows the corrected procedure.
:::
