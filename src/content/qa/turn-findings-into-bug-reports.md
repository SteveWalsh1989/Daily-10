A bug report should let a teammate see what you saw. Write a report for the synthetic regression, where the success message appears but the preference disappears after reload.

1. Start the demo with `npm run demo`, then open [the regression case](http://127.0.0.1:4174/?fixture=regression). Start with an unchecked preference, enable it, save and wait for confirmation. Reload and check the setting. Use the bundled regression report if you are following offline.
2. Write numbered steps and cite the two attempts from `node qa-bot.mjs report regression`.
3. State the actual setting and one concrete user impact. Someone may believe the summary is enabled when the app has discarded their setting.

::: prompt Turn an observation into a bug report
Draft a bug report from this reproduction and evidence:

[paste your steps and evidence]

Use a short title, preconditions, steps, expected, actual, reproducibility and impact. Keep the practice environment explicit. Leave root cause open unless the supplied observations establish it.
:::

Compare the draft to your reproduction. If it says that an email was missed, change it to describe the observed preference state.

::: takeaway
A report can be urgent and actionable without claiming downstream impact you never observed.
:::
