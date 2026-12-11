Open a disposable task-list copy. Use the `token-weather` sample you inspected on Day 28, or get it from Anthropic's playground and inspect it first. Save its absolute folder path. Run `claude` in the practice folder and note what `/context` reports. Exit, then start `claude --plugin-dir /absolute/path/to/token-weather` in that same folder. Replace the example path with yours. [Sample and loading guide](https://code.claude.com/docs/en/plugins/mods/overview)

::: prompt Compare the two readings
Read task-count.ts and explain the open-count rule in one sentence. Leave the files unchanged.
:::

Observe the forecast above the prompt, then run `/context`. Which tells you at a glance that the window is filling, and which explains what occupies it? Exit and start a plain session to verify that a session-only sample is gone. Record one situation where the forecast would change your next action.

::: takeaway
Try one mod against a specific decision before adding it to your daily setup.
:::
