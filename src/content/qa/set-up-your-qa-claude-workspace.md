Start with a local practice app and a bot you can run without an account. Over this track, you’ll test a notification setting, collect browser evidence, ask Claude to draft a handoff, and check its draft against the evidence.

1. [Download the QA practice project](/practice/qa-quality-bot.zip) and unzip it. Open a terminal in the `qa-quality-bot` folder. This is the folder that contains `qa-bot.mjs`.
2. Run `node --version` and check for Node.js 20 or later. Then run:

```sh
node qa-bot.mjs verify
```

::: screenshot qa/fixture-baseline

3. Open Claude with whichever account you’re approved to use and try the prompt below. If you have no Claude access, use the worked drafts in `drafts/` for the model exercises. Playwright setup comes later.

::: prompt Set up a practice chat
I’m learning QA with a local notification-preferences app. The bot will report a pass, a confirmed fixture regression, a flaky retry, or an inconclusive run. Use the supplied test evidence for any factual claims. When an observation is missing, tell me what would establish it.
:::

Write down the practice folder location and one boundary for anything you transfer to Claude, such as “share only the synthetic attempt rows.”

::: takeaway
The verification command is your baseline. An approved Claude session helps draft explanations, and the sample drafts let you practise without one.
:::
