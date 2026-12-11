In a disposable copy of the invite pack, inspect Anthropic's `replay-theater` sample. From the practice folder start `claude --plugin-dir /absolute/path/to/replay-theater`, substituting the sample's actual path. Use a fresh copy if you already corrected the queued message. [Anthropic's sample mods](https://code.claude.com/docs/en/plugins/mods/overview)

::: prompt Make a change you can explain
Use the file editor to change only the queued confirmation in preview/messages.js from Email delivered to Resend queued. Explain what an admin sees and leave the cooldown alone.
:::

Immediately run `/replay` to step through the last turn's edits. Before reading the final diff, predict the changed file and the number of messages touched. Compare with `git diff`, then click Resend in the preview. For Roomline, repeat with the recovery message in `studio.js`. Without the mod, use the diff and manually replay the same action.

::: takeaway
The replay explains how an edit unfolded. The final diff and preview show what you are handing to a reviewer.
:::
