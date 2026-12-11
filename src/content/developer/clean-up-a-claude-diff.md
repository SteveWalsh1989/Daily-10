Choose one unrelated hunk in a small working diff and remove only that edit. In a disposable copy of the practice task list, imagine the archive fix arrived with a headline change in `App.vue`. The expected change covers the count rule and its regression test.

::: prompt Identify one hunk to remove
Compare [diff] with [acceptance check]. Identify one unrelated hunk I can remove while preserving the regression test and any existing work. Explain why it is out of scope and show the result I should expect from git status. Keep the review read-only.
:::

Run `git status --short` and read the proposed hunk. In your editor, undo only the headline change you introduced for practice. Run `git diff --check` and `node --test task-count.test.mjs`. Look for two intended files in the practice diff and a passing archived-task assertion.

::: screenshot developer/diff-after-cleanup

::: takeaway
A clean diff makes it possible to review the intended behaviour and its evidence together.
:::
