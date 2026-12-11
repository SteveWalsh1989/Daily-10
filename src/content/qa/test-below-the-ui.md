The browser shows that the setting is unchecked after reload. A direct API check can establish what value the practice service sends back.

1. Start the demo with `npm run demo`. In another terminal, POST the same synthetic boolean to the passing and regression fixtures.

```sh
curl -sS -X POST 'http://127.0.0.1:4174/api/preferences?fixture=pass' \
  -H 'content-type: application/json' --data '{"weeklySummary":true}'
curl -sS -X POST 'http://127.0.0.1:4174/api/preferences?fixture=regression' \
  -H 'content-type: application/json' --data '{"weeklySummary":true}'
```

::: screenshot qa/api-response-comparison

2. Observe `true` for the pass fixture and `false` for the regression fixture. In a separate request, send the string `"true"` with `curl -i` and check for a 400 response from the passing fixture. Keep that contract separate from whether the browser saves and reloads the value.
3. Stop the demo before running Playwright again.

::: prompt Decide what belongs below the UI
The practice API accepts a boolean and returns the saved value. The browser test checks the setting after reload. Which assertion belongs in a direct API check, and which observation still requires a browser session?
:::

::: takeaway
A direct request isolates response behavior. The browser journey still verifies what a user sees after reload.
:::
