Implement the smallest part of the Day 29 contract. Use a disposable folder and a two-line text fixture. Start here if you have no prior notes:

```text
ℹ pass 3
ℹ fail 0
```

Save those lines to `test-output.txt`. The output for this exercise is exactly `3 passed, 0 failed`.

::: prompt Build the local test-summary helper
Propose a dependency-free summarize-checks.mjs that reads Node spec-reporter output from standard input. Read the ℹ pass and ℹ fail summary lines and print “3 passed, 0 failed” for the sample below. Print “Unknown test result” if either count is missing. Show the code and a command I can run before writing any file.

ℹ pass 3
ℹ fail 0
:::

Save the script, review its input handling, and run `node summarize-checks.mjs < test-output.txt`. Compare its output with the expected line. Keep the fixture for Day 31.

::: screenshot developer/test-summary-tool

::: takeaway
Build one complete input-to-output path and verify it against the example before expanding the tool.
:::
