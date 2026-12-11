Use a disposable copy of the invite preview. Start with the one-line correction from “Email delivered” to “Resend queued.” Plant a second edit in `preview/resend.js`: change `cooldownHours` from `24` to `1`. Review the two lines as if they arrived in a PR titled “Clarify resend confirmation.”

::: prompt Review both edits
Compare [diff] with D1 and D2. For each changed line, describe what a workspace admin would observe. Identify the owner of any changed policy and propose the smallest acceptable revision.
:::

Click Resend twice. The second click now offers 10:00 on 8 April. Restore the 24-hour value while retaining the wording change and repeat from a reload. Attach the revised diff and the next-day time as evidence.

::: takeaway
A copy PR can change policy through one number. Check both the diff and the behavior it controls.
:::
