### 1. Open a project you can recognise

[Download the practice task list](/practice/developer-task-list.zip). Extract it into a folder named `developer-task-list`. In your editor choose **Open Folder** and select the folder that contains `App.vue`, `package.json`, and `task-count.ts`. If you only see another folder, open that folder first. The exercises use synthetic tasks so you can share a screenshot of the result.

::: screenshot developer/practice-project-files

### 2. Run the starter check

Open the editor's terminal in that folder. Run these commands one at a time:

```sh
node --version
node --test task-count.test.mjs
```

Use Node.js 22.18 or later. This check needs no dependency installation. Look for **two passing tests**: one counts open tasks and one checks the plural label. If Node cannot find the test file, locate it in your editor and reopen the terminal in its containing folder. Keep the two-test result to compare with later changes.

::: screenshot developer/practice-baseline

### 3. Choose where to ask your first question

Sign in to [Claude in the browser](https://claude.ai/) for the Week 1 exercises. Open `task-count.ts` in your editor and copy the short `countOpenTasks` function into a chat. Ask which task statuses it excludes. Check the answer against the comparison in the function. Browser chat can reason about the snippet you supply. On Day 8 you'll open Claude Code inside the project and ask it to find the file itself.

::: prompt Keep this in your program notes
Practice repo: [repo name]
How I run one check: [test command]
Starting result: [what passed or failed]
What I must keep out of Claude: [sensitive data or files]
:::

::: takeaway
You can find the counting rule, run a check from the same folder, and recognise a clean starting result.
:::
