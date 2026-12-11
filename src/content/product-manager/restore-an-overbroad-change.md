Start with a Git baseline in a disposable invite pack. In an interactive Claude Code session, ask it to use its file-editing tools to change both the queued message and the cooldown. Then ask it to create a separate `probe.txt` containing `checkpoint test` using only a shell command. Inspect `git diff` and `git status --short`. [Checkpoint behavior](https://code.claude.com/docs/en/checkpointing)

::: prompt Restore and narrow the change
After I restore the files, propose a copy-only edit to preview/messages.js. Name the user-visible change and the check showing that D2 still holds. Wait for me to inspect the proposal.
:::

Use `/rewind` and choose to restore the code to before the first edit. Check that the tracked code edits disappeared and the shell-only file remains. Now apply the copy-only change, reload the preview and click Resend twice. Confirm the second click still gives the next day's time.

::: takeaway
Practise recovery on a disposable change and inspect the actual working tree afterward.
:::
