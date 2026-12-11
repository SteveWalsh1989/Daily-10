Have another tester run the practice project and explain the result back to you. Their first run will show where your instructions rely on context only you have.

1. Write a short handoff with four commands: `node qa-bot.mjs verify`, `node qa-bot.mjs report flaky`, `node qa-bot.mjs prompt flaky`, and `node qa-bot.mjs evaluate flaky drafts/flaky-grounded.json`.
2. Include Node 20 or later, the practice folder, the expected output and what requires a human to review. A teammate can use the offline draft when they lack Claude access.
3. Ask them to identify the first failure and the retry, then tell you what they would check next. If you are practising alone, open a fresh terminal and follow only your written instructions.

::: prompt Find a missing handoff step
Review these QA bot run instructions as a teammate opening the practice folder for the first time:

[paste your run instructions]

Find the first prerequisite, command or expected result that is unclear, and suggest one direct edit.
:::

::: takeaway
A good handoff lets a new reader run the tool and explain what its evidence actually establishes.
:::
