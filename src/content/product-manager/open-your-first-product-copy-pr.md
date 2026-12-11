In your own practice Git repository, commit the extracted starter as a baseline, then create a branch for the copy change. Open `preview/index.html`, click Resend once, and compare “Email delivered” with `resend_queued` in the log. D1 promises queueing; the preview has no delivery receipt.

::: prompt Make the smallest copy change
Update the queued confirmation in preview/messages.js so it states exactly what the preview observed. Show the diff and give me a manual check for the first click and the immediate repeat.
:::

Reload, click twice, and capture the queued confirmation and blocked repeat. Inspect `git diff`, commit the copy edit, and open a draft PR on your practice remote with the two results. For local-only practice, write the same PR body beside the diff. The expected diff changes one message.

::: takeaway
A product-copy contribution is ready for review when its wording matches an observable product state.
:::
