### Install and verify

Open the [Claude Code quickstart](https://code.claude.com/docs/en/quickstart). Select the installer for the shell you actually have open. On Windows, a prompt starting with `PS` means PowerShell. Use your organisation's installation route if it manages Claude Code.

After installation, **open a new terminal** and run `claude --version`. Read the version from your own output. The number in the example will change as Claude updates.

::: screenshot developer/claude-code-version

### Start a session in the practice folder

Open the extracted [practice task list](/practice/developer-task-list.zip) in your editor. In a terminal opened from that folder, run `node --test task-count.test.mjs`. Two passing tests confirm you have the starter files.

In that same terminal, run `claude`. If this is your first launch, you may see a theme picker. Choose a readable theme and continue.

::: screenshot developer/first-run-theme

Select the account or provider your team uses. If a browser sign-in opens, complete it and return to the terminal. An existing login can skip this step.

::: screenshot developer/first-run-login

Find the working directory in the Claude Code session. It should end in your practice folder. If it points somewhere else, type `/exit`, open the correct folder in your terminal, and run `claude` there.

::: prompt Ask your first repository question
Where does this app decide which tasks count as open? Show me the file, the function, and the condition. Read only. I want to check the answer myself.
:::

Open `task-count.ts`, find `countOpenTasks`, and compare its filter with the reply. In the starter, any status other than `done` passes the filter. That includes `archived`, a detail you'll investigate later.

::: note If the CLI doesn't start
A “command not found” or “not recognized” message happens before sign-in. Follow the PATH troubleshooting link in the quickstart and retry the version check in a new terminal. While access is being arranged, paste the function into browser chat and do the same inspection there.
:::

::: takeaway
A version number verifies the installation. Finding the exact counting condition verifies that your first session can inspect the intended project.
:::
