Open the corrected preview and `reference/prd-v2.md`. Make a three-row review card: queued, repeat blocked, failed then retried. Write the expected message, event, and next available action in each row before opening the preview.

::: prompt Prepare a product acceptance card
Read RQ2 and RQ4 in [approved PRD]. For each of the three rows, give the starting condition, one action, and observable evidence. Identify when I need to reset the invite.
:::

Reload for the failure row, choose **Pending invite with queue failure**, and click. Switch to **Pending invite** without reloading and retry. Expect `resend_failed` followed by `resend_queued`. File the first mismatch with the exact steps, or mark all rows observed and attach your card.

::: takeaway
A failed request has its own recovery promise. Test the retry on the same invite.
:::
