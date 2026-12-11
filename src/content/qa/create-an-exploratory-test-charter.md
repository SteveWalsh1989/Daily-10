The smoke test checks the normal path. Today you’ll investigate what a person experiences when Save fails.

1. Write a five-minute charter: “Explore recovery after a failed Save using the local flaky fixture to discover whether feedback is clear and whether the attempted setting persists.”
2. Start the app with `npm run demo`. Open [the flaky first attempt](http://127.0.0.1:4174/?fixture=flaky&attempt=0) using your browser, turn on the checkbox, save, then reload. Use a fresh browser window without stored state. If you’re following the offline path, use the screenshot and `node qa-bot.mjs report flaky`.
3. Capture three notes: action, observation and next question. The fixture returns an error on that fixed URL. The Playwright project separately exercises the retry.

::: screenshot qa/preferences-error

::: prompt Turn notes into a second charter
Here are my short exploratory notes about failed Save:

[paste your notes]

Give me one five-minute follow-up charter about recovery. Name the user risk, test conditions and an observation I should record. Identify anything you are assuming.
:::

::: takeaway
A narrow exploratory charter gives you room to investigate while keeping the session focused on one user risk.
:::
