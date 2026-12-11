Run one user journey from action to persistence. The supplied test in `preferences.spec.mjs` checks the Weekly activity summary checkbox after a real reload.

1. Run the passing project, then ask the bot to read the evidence it just wrote.

```sh
npm run browser -- --project=pass
node qa-bot.mjs report pass evidence/pass.json
```

2. In the spec, find the locator, the Save response wait, and the assertion after reload. The response wait starts before the click. The locator assertion can retry when a page update takes time.
3. If you’re learning from the worked example, run `node qa-bot.mjs report pass` and read the pictured user confirmation. Check the first attempt’s saved setting in the report.

::: screenshot qa/preferences-saved

::: prompt Review the smoke assertion
Use only the supplied Playwright test. Explain which line checks what the user sees, which line checks persistence after reload and where a fixed sleep would hide a synchronization problem.

[paste the test]
:::

::: takeaway
A useful smoke test proves one valuable outcome through the same interaction a user takes.
:::
