Use the [Claude Code quickstart](https://code.claude.com/docs/en/quickstart) to install the CLI for your operating system. Follow your organisation's approved access route. Browser sign-in and CLI access can have different requirements.

1. Open a new terminal and run `claude --version`. A working installation prints a version number.
2. In your extracted [practice task list](/practice/developer-task-list.zip) or an approved scratch repo, run `claude`. Complete the first-run sign-in if it appears and confirm the working directory is your practice folder.
3. Paste the inspection prompt below. Compare the reply with the files you can see.

::: screenshot developer/claude-code-version

::: prompt Inspect the repo in Claude Code
Inspect this folder without editing files or installing dependencies. Name the main language, one application file, and the smallest check I can run. Tell me where each answer came from.
:::

For the practice folder, a useful reply names TypeScript, `App.vue`, and `node --test task-count.test.mjs`. Run the check yourself and expect two passing starter tests in a fresh copy.

::: note Installation trouble
Use the troubleshooting link in the official quickstart for your operating system. Time spent installing or getting access is setup time. You can work through the example in a browser while you sort it out.
:::

::: takeaway
Verify the CLI opens in the intended folder and that its answers match files you can inspect yourself.
:::
