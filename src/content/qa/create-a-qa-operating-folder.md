Set up a place where tomorrow’s evidence will be easy to find. Start by keeping the stable expectations near the test and your working notes outside the generated artifacts.

1. Put `qa-contract.md` and `qa-report-template.md` in a local `notes/` folder next to the practice scripts.
2. Create `notes/index.md` with four links or paths. Include the acceptance contract, the bug template, `fixtures/` for known inputs, and `evidence/` for generated attempt packets. Playwright also writes its local artifacts to `test-results/` and `playwright-report/`.
3. Run `node qa-bot.mjs report pass` and add a single dated entry to the index. Record which packet you used and who could rerun it.

::: prompt Review my evidence index
This is my small QA folder index:

[paste your folder index]

Mark which items another tester needs to rerun the check and which items are ephemeral. Suggest the smallest change that would help someone find the source of a handoff claim.
:::

Keep any notes you want to reuse out of Playwright’s generated output folders.

::: takeaway
A handoff is faster to verify when people can find the contract, the test and the underlying attempt.
:::
