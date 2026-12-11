Make a first triage decision based on what happened in each attempt. For the practice bot, a flaky result means the same check failed first and passed on retry. It leaves the original failure open for investigation.

1. Run `node qa-bot.mjs report flaky` and label each sentence you write as **observed** or **hypothesis**.
2. Write an observed sentence that names both attempts and their HTTP responses. Write a hypothesis that stays tentative, such as “The first failure may have come from the Save service.”
3. Decide what evidence would justify routing it. A useful next check is to inspect the first Save request and compare the retry on the same contract.

::: prompt Triage the two attempts
Here are two synthetic attempt rows for the same check:

[paste the first attempt and retry]

Draft a handoff with observed behavior, one tentative hypothesis, one owner to ask and one discriminating check. Cite the attempt IDs and keep the original failure visible.
:::

A 503 supplies a clue about this request. A broader service or network incident takes additional evidence.

::: takeaway
A passing retry changes the classification. Both attempts still belong in the handoff.
:::
