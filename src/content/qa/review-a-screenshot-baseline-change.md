Start `npm run demo` and open the preferences page at 360 by 740 CSS pixels. Capture the Save action and status after a failed save using `?fixture=flaky&attempt=0`. In a practice copy, clarify the error text. Capture it again at the same size, restarting the demo server after each source edit because it reads the HTML at startup.

::: prompt Review the baseline candidates
Compare [original and candidate captures] against the recovery requirement. Identify the intended wording change and any changed ability to read the error or reach Save. Give an accept or reject decision with one visible detail.
:::

Make a second candidate by applying `overflow: hidden; height: 1em` to the form at narrow widths. Restart the server and repeat the same state and viewport. Reject the candidate where the retry action is clipped; retain the clean copy-only capture and its reproduction recipe.

::: takeaway
Approve a visual baseline only after checking which user action the new image preserves.
:::
