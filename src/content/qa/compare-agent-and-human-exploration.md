Start `npm run demo` from the QA pack. In a fresh browser session give yourself five minutes at `http://127.0.0.1:4174/?fixture=regression`. Record actions and observations. In another fresh session give Vercel's `dogfood` skill the same local URL, time budget, and scope. Keep your own findings out of its instructions. [Dogfood skill](https://github.com/vercel-labs/agent-browser/blob/main/skill-data/dogfood/SKILL.md)

::: prompt Run the same charter
Explore the local notification-preferences fixture as a first-time user. Focus on saving a change and returning to the page. Record the steps and evidence for each finding. Keep the fixture and its source unchanged.
:::

Compare the reports. Replay one agent finding in a fresh browser and mark it confirmed or unreproduced. Record one path neither pass exercised, such as retry after an error. Without browser automation, exchange the charter with a teammate. Keep the next charter focused on the uncovered behavior.

::: takeaway
An exploratory report becomes useful when another tester can reproduce its finding and identify the remaining gap.
:::
