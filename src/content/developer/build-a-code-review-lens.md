Write three review questions for a small change. For the task-list counter, use these:

1. Does the filter include exactly the `open` status?
2. Which assertion distinguishes the old and new behaviours?
3. Can the reviewer reproduce the result with one command?

::: prompt Apply the review questions
Review [small diff]. Check which statuses the counter includes, which assertion distinguishes the old and new behaviours, and whether I can reproduce the result with a single command. For another project, use these checks: [review checks]. Give one finding with the file, the input that exposes it, and the expected result. If you lack evidence for a question, mark it as unknown. Keep the review read-only.
:::

Practice with a candidate diff that changes the predicate in `task-count.ts` to `task.status === 'open'` but leaves the starter tests untouched. The predicate is correct and the starter tests pass. The coverage gap is a test containing an archived task. Check the actual test file before keeping the finding.

::: screenshot developer/review-code-only

::: takeaway
A small review rubric tells you what evidence to look for and which missing check to request.
:::
