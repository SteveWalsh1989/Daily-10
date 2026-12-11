Use `fixtures/regression.json` from the [QA practice pack](/practice/qa-quality-bot.zip). First ask a single session to explain the lost preference and record the time and supporting observation. Agent teams are experimental. In a separate interactive practice terminal on macOS or Linux, start `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1 claude` in the extracted folder. This scopes the flag to that process. [Agent teams and availability](https://code.claude.com/docs/en/agent-teams)

::: prompt Compare the evidence
Create two read-only teammates. One tests the hypothesis that the save request failed. The other tests whether a successful request lost the value. Have each quote an attempt row and challenge the other explanation before reporting. Make no changes.
:::

Both attempts show HTTP 200 and an unchecked preference after reload. Ask the lead to shut down the teammates. Compare the evidence, elapsed time, and coordination effort with the single run. Without the preview, compare the hypotheses in two ordinary sessions or continue to the shipping lesson.

::: takeaway
Parallel investigation earns its cost when the exchange changes or strengthens a conclusion.
:::
