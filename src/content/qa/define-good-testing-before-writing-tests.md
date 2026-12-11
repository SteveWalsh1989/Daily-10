“Click Save” tells a tester what to do. Today you’ll specify what a user should still see after Save has finished.

1. Create a local note named `qa-contract.md`. Write this rule: “Turning on Weekly activity summary and saving keeps it checked after reload.”
2. Write the starting state, action and expected result as a single scenario. Start with the setting unchecked in a fresh browser session. Check it, save, wait for the confirmation, reload and inspect the checkbox again.
3. Run `node qa-bot.mjs report pass`. In the first attempt, find both the successful Save response and the checked setting after reload.

::: prompt Find a false positive
The intended behavior is that turning on Weekly activity summary and saving keeps it checked after reload. The status can say “Preferences saved” even when the value is wrong. Give me one assertion that could still pass in that situation and one assertion that would catch the user-visible problem.
:::

Add your stronger assertion to the note. For example, “After reloading, the checkbox is checked.”

::: takeaway
An assertion earns its place by observing the user outcome that can break.
:::
