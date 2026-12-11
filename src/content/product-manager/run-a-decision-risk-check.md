Test a decision draft against one bad outcome before committing it. For the invite pilot, imagine an admin sees a green success message and concludes the teammate already received an email. Use the Engineering review (`E1`) and Product decision log (`D1`) as your source material.

::: prompt Check an assumption before committing
Review this decision against the evidence I supplied: [decision draft]. Give me one plausible user harm, the assumption behind it, the source that could confirm or refute that assumption, and the smallest test or decision that reduces the risk. Flag any changed commitment for human approval.
:::

Open `E1` and confirm that queuing differs from delivery. Change the draft’s success message to say “Resend queued” if it overpromises. Add an acceptance check that exercises that wording on queue success.

::: takeaway
A risk review earns its place when it changes a check, the scope, or a decision.
:::
