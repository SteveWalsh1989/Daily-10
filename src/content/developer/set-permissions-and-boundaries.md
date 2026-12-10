Practise declining one harmless edit in a fresh [practice task list](/practice/developer-task-list.zip). Start with a folder that has no file named `practice-note.txt`.

### Inspect the active rules

Launch Claude Code in the practice folder. On first opening a folder, a workspace trust screen may appear. Check that the path is the starter you extracted before continuing. This choice applies to opening the folder. Individual tool actions have their own rules.

::: screenshot developer/workspace-trust

Enter `/permissions` to see which rules already apply. For this exercise, use **Manual** mode if available. An existing allow rule or a mode that accepts edits can change whether you see a prompt. Anthropic documents the modes and shows a [worked permission prompt](https://code.claude.com/docs/en/permissions#permission-system).

::: screenshot developer/permission-rules

::: prompt Request a single file operation
Attempt to create practice-note.txt in this folder with the single line "Practice note.". Use the file-writing tool. If I decline, stop there.
:::

### Read the decision before choosing

Find the file path and proposed line. Could you describe the whole change to a teammate? Compare the option for this action with any option that would allow later actions too. **Decline** the edit for this drill.

::: screenshot developer/first-write-approval

Look for `practice-note.txt` in your editor's file list. After a declined first write, it should still be absent. If the file appeared without a prompt, inspect your active mode and rules and record which setting explains it. Use the example in the permissions reference if your organisation manages these settings.

::: takeaway
Read the operation, target, and duration of the permission. Then check the filesystem to see what happened.
:::
