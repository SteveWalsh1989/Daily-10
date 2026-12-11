Start with `fixtures/flaky.json` and one fresh run of `npm run browser -- --project=flaky`. Write down the first-attempt status, retry status, and value after reload. In `server.mjs`, locate the condition that deliberately returns 503 on attempt zero.

::: prompt Investigate one recurring signature
Compare [attempt history] with [current run]. Describe the recurring signature, the smallest explanation consistent with the server code, and the rerun that would disprove it. Keep first attempts visible.
:::

In a disposable copy only, remove the seeded 503 branch and rerun the flaky project twice with `--retries=0`. Both first attempts should now pass. Record the result and restore the seed for the other lessons. On a real suite, use the same comparison on observed failures at the next monthly review.

::: takeaway
A retry can conceal a failure. Compare first attempts before and after the proposed fix.
:::
