Prepare a release card for a change that touches successful saves and the retry message after an error. You have `node qa-bot.mjs report pass` for persistence and an unavailable environment in `fixtures/inconclusive.json`. The error-recovery interaction still needs a check.

::: prompt Write the release recommendation
Using [release scope and evidence], name the behavior verified, the behavior still uncovered, the user consequence, and one check that would most change your recommendation. Address the release owner and identify who will run it.
:::

Run the demo with `?fixture=flaky&attempt=0`, check Weekly activity summary, and save. Observe the error and enabled retry button. Exercise a successful attempt using `?fixture=flaky&attempt=1`. Record that these are two fixture states and that recovery within one live request sequence is still unverified. Update the recommendation with that limit.

::: takeaway
A release owner can act on a precise coverage gap with an owner and a next check.
:::
