Try a small task with a known answer. Use two models you can access in [Claude.ai](https://claude.ai/), or use the supplied responses below. Your menu may include {{CLAUDE_MODEL_FAMILY_EXAMPLES}}. Send the same prompt in fresh chats and keep the effort setting the same if both models expose it.

::: prompt Run this in two fresh chats
A task list contains one open task, one archived task, and one done task. Only open tasks count toward the active total. Give the active count, then suggest one test that would catch a mistakenly included archived task.
:::

**Expected result:** one active task. A useful test includes one open task and one archived task and expects `1`.

- **Sample A:** “One active task. Check that one open task plus one archived task still counts as one.”
- **Sample B:** “One active task. Check that an empty list returns zero.”

Score each response for the correct count and whether its test would catch the reported mistake. Both samples get the count right. Only sample A tests what happens when an archived task is present. If both live answers pass, use the faster one for this task and record when you would try a stronger model or higher effort.

::: screenshot developer/archive-model-reference

In Claude Code, `/model` shows the available models and `/effort` adjusts the reasoning effort where supported. Record the model and effort you actually ran. [Anthropic's model settings](https://code.claude.com/docs/en/model-config) · [Current model lineup](https://platform.claude.com/docs/en/models/overview)

::: takeaway
Choose a model after checking its output against a concrete answer. Save one short rule for routine work and one reason to escalate.
:::
