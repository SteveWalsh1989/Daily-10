---
title: 'Triage a CI failure with Claude'
estimatedMinutes: 10
focus: 'Delivery'
---

CI failures are one of the most practical places to use Claude carefully. The trap is pasting a log and asking for a fix. Good triage separates noisy output from the first meaningful failure, finds a local reproduction command, and avoids changing code before the evidence points somewhere.

Today you will use Claude to turn a failing job into a clear next step.

1. Open a failed CI job, test run, or build log. Use a safe repo or sanitized output.
2. Copy only the relevant section: command, failing step, error, stack trace, and nearby context. Remove secrets, customer data, tokens, internal URLs, and private branch names.
3. Ask Claude to triage before proposing fixes.

::: prompt Paste this prompt and hit Enter
I need to triage this CI failure.

CI context:
[paste job name, command, and relevant log excerpt]

Do not suggest code changes yet. First tell me:

- The first meaningful failure in the log
- What output is likely noise
- The likely failing area of the codebase
- The smallest local command I should run to reproduce it
- What extra context would change your diagnosis
- Whether this looks like a code issue, test issue, environment issue, dependency issue, or flaky failure
  :::

4. Run or inspect only the smallest next check.

::: followup Follow up with this
Here is the local result:

[paste command output or inspection result]

Update the diagnosis. Separate confirmed facts from assumptions. If a code change is needed, propose the smallest fix plan only.
:::

5. If the failure is flaky or environmental, ask for evidence before changing code.

::: followup Optional follow up
This may be flaky or environment-related. What evidence would prove that, and what should I avoid changing until we know?
:::

6. Save the final diagnosis as a PR comment or issue note if it would help reviewers.

You're done for the day. Tomorrow: preparing a clean demo.

::: takeaway
Use Claude to shrink CI noise into a reproducible signal. Do not let a failing log turn into a speculative patch.
:::
