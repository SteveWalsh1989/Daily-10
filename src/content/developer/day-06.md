---
day: 6
title: 'Run a code-risk check'
estimatedMinutes: 10
focus: 'Quality'
---

Claude is most dangerous when it sounds confident about code you are not equipped to judge quickly. Today you will practice stacking small checks so fewer mistakes slip through. The value is immediate: before you accept an answer, you will force the model to expose assumptions, failure modes, local fit, and verification.

Use this on any Claude-generated implementation, especially when it touches security, data loss, auth, payments, migrations, accessibility, or production infrastructure.

1. Ask Claude for a small implementation related to your stack.

::: prompt Paste this prompt and hit Enter
I'm working in a [language and framework] repo. Write a small implementation plan and code example for [feature]. Assume this will go through production code review.
:::

2. Read the answer once. Do not accept it yet.
3. Run these checks one at a time.

::: followup Check 1: assumptions
List every assumption your answer depends on. Which assumptions would be dangerous if they were wrong?
:::

::: followup Check 2: failure modes
Under what conditions would this implementation fail, cause a regression, or create confusing behavior for users?
:::

::: followup Check 3: local fit
What repo patterns would you inspect before editing code so this does not introduce an inconsistent approach?
:::

::: followup Check 4: verification
What exact tests, type checks, manual checks, or logs would prove this change is working and did not break nearby behavior?
:::

4. Compare the original answer with the risks it found.
5. Save the four checks. They are useful any time a Claude answer feels good but unverified.

You're done for the day. Tomorrow: teaching Claude your code standards.

::: takeaway
No single validation step catches everything. Stack assumption, failure-mode, local-fit, and verification checks before trusting Claude's code.
:::
