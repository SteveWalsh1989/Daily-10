Turn one reproduction into a small experiment. In the [practice task list](/practice/developer-task-list.zip), the active total could be wrong because the task status fails to change or because the counting rule includes archived tasks.

::: prompt Choose one decisive check
Here is the reproduction: [reproduction]. Give me two plausible causes and one check that would distinguish them. Tell me what each result would imply. Wait for the result before proposing a fix.
:::

For the sample, call the counting function directly with one open and one archived task. A return value of `2` isolates the issue to the count without relying on the Vue click handler. Inspect `task-count.ts` to confirm what it includes.

```sh
node --input-type=module - <<'EOF'
import { countOpenTasks } from './task-count.ts'
console.log(countOpenTasks([
  { id: 1, title: 'Review acceptance criteria', status: 'open' },
  { id: 2, title: 'Check the release notes', status: 'archived' },
]))
EOF
```

::: screenshot developer/archive-model-reference

Save the observation and the supported hypothesis in two lines.

::: takeaway
Choose a check that distinguishes between explanations before changing code.
:::
