Run `npm run demo` and open the pass fixture in a fresh private browser window. Use two manual test cards in the same tab. Card A enables Weekly activity summary, saves, and checks it after reload. Card B opens the same URL and expects the default unchecked state. Run B alone, then run A followed by B.

::: prompt Find the leaking state
Compare [two run orders and observations]. Which state survives a page reload? Where is it written and read in preferences.html? Propose a setup that gives each independent card the same starting condition.
:::

Repeat B then A from fresh storage. Identify `daily-10-qa-weekly-pass` as the shared key. Rerun A then B in separate fresh browser contexts and verify both pass. The bundled Playwright test already gets a fresh context per attempt; avoid clearing storage between Save and the reload being tested.

::: takeaway
Reset state between independent tests and preserve it across the steps of the behavior under test.
:::
