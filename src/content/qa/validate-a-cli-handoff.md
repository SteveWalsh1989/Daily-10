From the QA pack, run `node qa-bot.mjs prompt flaky` and inspect the synthetic evidence. The evaluator expects `outcome`, `summary`, `evidenceIds`, `uncertainty`, and `nextCheck`. With an authenticated Claude CLI and `jq`, feed the packet into print mode. [Structured CLI output](https://code.claude.com/docs/en/headless)

```sh
node qa-bot.mjs prompt flaky | claude -p --output-format json --json-schema '{"type":"object","properties":{"outcome":{"type":"string"},"summary":{"type":"string"},"evidenceIds":{"type":"array","items":{"type":"string"}},"uncertainty":{"type":"string"},"nextCheck":{"type":"string"}},"required":["outcome","summary","evidenceIds","uncertainty","nextCheck"],"additionalProperties":false}' > response.json
jq -e '.structured_output | select(type == "object")' response.json > my-flaky-draft.json
node qa-bot.mjs evaluate flaky my-flaky-draft.json
```

Check that each command succeeds before using its output. For an offline replay start from `drafts/flaky-grounded.json`.

::: prompt Check the meaning of the JSON
Compare [structured handoff] with [flaky attempt rows]. Which claim depends on seeing the first attempt as well as the retry? Identify any claim the field types alone cannot verify.
:::

Change only the outcome to `pass` in a copy of the complete draft and rerun the evaluator. The field is still a string. The evaluator should reject the outcome because the first attempt failed. Save the original, the faulty copy, and the failed check.

::: takeaway
A schema checks the shape of the handoff. The recorded attempts let you check its meaning.
:::
