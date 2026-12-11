In a fresh invite preview click Resend twice, then select Accepted invite and click once more. Keep the log in order. A teammate proposes reporting these three clicks as “three successful resends.” Trace the calls to `recordAttempt` in `preview/resend.js`.

::: prompt Define the event precisely
Using [event log] and D2, define a queued resend, a blocked repeat, and an ineligible attempt. Give the count of each and identify which event, if any, proves email delivery or seven-day acceptance.
:::

You should have one queued, one blocked, and one ineligible event. Define the metric as a count of queued jobs, then check `evidence/analytics.md` for the different denominator and observation window needed for the acceptance metric.

::: takeaway
A click, a queued job, and an accepted invite answer different product questions.
:::
