Open the [QA practice project](/practice/qa-quality-bot.zip). In `CLAUDE.md`, name the observable contract, `preferences.spec.mjs`, and the four scenarios in `scenarios.mjs`. Use the README to record the command for one Playwright project, how to reset manual browser storage, and where the reporter writes attempt evidence. [Claude Code project instructions](https://code.claude.com/docs/en/memory)

::: prompt Draft the contributor guide
Write the shortest contributor guide that lets a new QA tester run the regression scenario, preserve both attempts, and tell an application failure from a bad expectation. Cite the actual command and files in this folder.
:::

Ask a fresh session to plan a response to “The regression test is red; fix it.” The seeded case should fail even after retry. Check that the plan inspects the response and post-reload state before changing the expectation. Record the evidence that would justify changing a test.

::: takeaway
A QA guide should make the intended failure as easy to reproduce as the passing case.
:::
