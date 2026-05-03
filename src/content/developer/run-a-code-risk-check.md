Claude is most dangerous when it sounds confident about code you cannot judge quickly. Today you will stack four small checks before trusting an implementation. They force the model to show its assumptions, failure modes, repo fit, and verification path.

Use this on any Claude-generated implementation, especially when it touches security, data loss, auth, payments, migrations, accessibility, or production infrastructure.

1. Ask Claude for a small implementation related to your stack.

::: prompt Paste this prompt and hit Enter
I'm working in a [language and framework] repo. Write a small implementation plan and code example for [feature]. Assume this will go through production code review.
:::

2. Read the answer once. Do not accept it yet.

::: note Before you paste real context
If the work touches secrets, customer data, auth, payments, or private incidents, replace specifics with a sanitized summary first. The useful skill is making Claude reason about the shape of the risk without exposing data it does not need.
:::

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

::: followup Check 5: safe context
What information did I give you that was not necessary for this implementation? What should I remove, anonymize, or summarize before using this workflow on real production work?
:::

4. Compare the original answer with the risks it found.
5. Save the five checks. They are useful any time a Claude answer feels good but unverified.

You're done for the day. Tomorrow: teaching Claude your code standards.

::: takeaway
Do not trust a polished answer on sight. Make Claude expose assumptions, failure modes, repo fit, verification, and context boundaries before the code gets near a branch.
:::
