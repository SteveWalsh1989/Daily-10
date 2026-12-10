See how a permission decision works in a clean [practice task list](/practice/developer-task-list.zip) folder. Claude Code permission modes and rules control actions. A sentence in a prompt communicates your intent.

1. Open Claude Code in the practice folder. Check the active mode and rules with `/permissions` and the [official permissions reference](https://code.claude.com/docs/en/permissions). For this drill, use Manual mode in the practice folder if your setup offers it.
2. Ask Claude to propose creating `practice-note.txt` with one line of dummy text. When you are ready to see what the tool asks, tell Claude it may attempt just that action. Read the proposed operation and decline it. If an approval prompt does not appear, stop the drill and inspect the active mode and any existing allow rules. You can also use the example on the permissions reference, which shows the command and available choices.
3. Confirm `practice-note.txt` is absent. Write down when you'd approve a single action and what would require a separate team decision, such as a package installation or change to a shared environment.

::: takeaway
Review the actual proposed action and its scope. Check the permission mode before relying on an approval prompt.
:::
