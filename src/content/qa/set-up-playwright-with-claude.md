The practice bot already reads the bundled fixtures. Today you can generate your own packet and inspect the browser output.

1. In the practice folder, install the pinned Playwright dependency and Chromium.

```sh
npm ci
npx playwright install chromium
```

2. Check that Playwright loads the four configured projects.

```sh
npm run browser -- --list
```

::: screenshot qa/browser-projects

3. Open `playwright.config.mjs` and find `webServer`. The test runner starts the local app for you. Stop any manually started demo first so port 4174 is free.

::: prompt Review the practice setup
I’m running the local notification-preferences practice app. Review this Playwright configuration for the server command, origin, retry count and trace mode. Explain what happens when I run only the pass project.

[paste the relevant configuration]
:::

::: note If you cannot install a browser
Use the pre-recorded fixtures and the lesson screenshots. The offline commands in `qa-bot.mjs` require only Node. If Playwright lists the projects but Chromium cannot start, that is an environment problem to resolve separately.
:::

See [Playwright’s installation guide](https://playwright.dev/docs/intro) for browser and host prerequisites.

::: takeaway
Confirm test discovery separately from browser startup so you can locate setup failures.
:::
