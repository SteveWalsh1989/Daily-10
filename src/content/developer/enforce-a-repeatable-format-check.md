Use a disposable branch of a repo that already has a formatter. In Daily 10 the check is `pnpm format`; `pnpm exec prettier --check path/to/file` narrows it to one file. Find the existing check in a hook or CI workflow before proposing another.

::: prompt Trace a formatting check
Trace [formatter command] from package.json to the hook or CI job that runs it. If the check is missing, show the smallest change that runs it. Name one file I can misformat to prove this works.
:::

Misalign indentation in that file and run the actual check. Record the nonzero result, format the file, and rerun it. When a check already exists, linking the contributor instruction to that command is enough.

::: takeaway
A reproducible failure and a passing rerun show exactly what a formatting rule enforces.
:::
