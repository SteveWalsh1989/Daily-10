Channels are a research preview. Use an authenticated Claude Code session, Bun, and an organisation that permits channels. In the QA practice folder install the official local demo with `/plugin install fakechat@claude-plugins-official`. Restart using `claude --channels plugin:fakechat@claude-plugins-official` and open `http://localhost:8787`. Use the local demo's synthetic messages. [Channels quickstart and availability](https://code.claude.com/docs/en/channels)

::: prompt Send this from the local demo
The practice save returned HTTP 200 but the setting was lost. Read fixtures/regression.json in the current workspace and reply with the observation that distinguishes a lost preference from a failed request.
:::

Watch the inbound event arrive in the open terminal. Check the reply in the demo browser against both attempts. Record which side initiated the event and where the reply appeared. Close the practice session. Without preview access, trace the same event using the documented quickstart transcript, then continue to the release recommendation.

::: takeaway
An inbound event supplies context. The session still needs evidence before it can classify the failure.
:::
