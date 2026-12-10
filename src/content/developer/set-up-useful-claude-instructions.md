Create a small project-level `CLAUDE.md` in an approved practice folder. It tells future sessions how to work in this repo. User-level instructions can hold your broader preferences. Claude Code's auto memory, when enabled, is maintained by Claude in a local per-project memory directory, with `MEMORY.md` as its index.

In the [practice repo](/practice/developer-task-list.zip), three lines are enough to start:

```md
# Practice task list

- Run `node --test task-count.test.mjs` for changes to task counting or labels.
- Keep task-counting rules in `task-count.ts` and describe cases explicitly in tests.
- Show the planned edit and wait for approval before changing files.
```

If the repo already has instructions, add only a line the team needs. Open a fresh Claude Code session and run `/memory` to check the loaded instructions. Ask which check the repo uses and compare the answer with the file. See [Claude Code memory and instructions](https://code.claude.com/docs/en/memory) for file scopes and auto memory.

::: takeaway
Use project instructions for shared conventions. Use Claude Code permission controls when an action needs enforcement.
:::
