Test whether someone can operate the same flow with a keyboard and tell whether Save worked.

1. Start `npm run demo` and open [the practice form](http://127.0.0.1:4174/). Use **Tab** to reach the checkbox, **Space** to change it, **Tab** to reach Save, and **Enter** to submit.
2. Look for focus on each control and verify you can return with **Shift+Tab**. If you have a screen reader available, listen for the checkbox name, checked state and Save status. The result appears in an element with `role="status"`.
3. If you cannot open the demo, use the screenshot to identify where the focus outline appears and mark keyboard behaviour and announcements as unverified. If your project already uses axe, run it alongside the manual sequence and record the results separately.

::: screenshot qa/keyboard-focus

::: prompt Draft a focused accessibility finding
Here are observations from a keyboard or screen-reader pass:

[paste your observations]

Draft a finding with the control, input method, expected behavior, actual behavior and user impact. Identify which part of the sequence I still need to verify.
:::

See [Playwright’s accessibility testing guide](https://playwright.dev/docs/accessibility-testing) for an automated scan example.

::: takeaway
Keyboard behaviour, accessible names and live feedback each need evidence from the interaction you tested.
:::
