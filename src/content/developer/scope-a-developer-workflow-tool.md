Scope one local helper with an input and an output you can check in a glance. The practice helper reads the Node test reporter's text and turns its summary into a line you can paste into a PR.

```text
Input:
ℹ pass 3
ℹ fail 0

Expected output:
3 passed, 0 failed
```

::: prompt Define the first slice
I want a local Node.js helper that reads a saved test transcript and prints one summary line. Given the input and expected output below, write the smallest contract and one acceptance check. List what the helper should return if a count is missing. Keep the tool local and dependency-free.

ℹ pass 3
ℹ fail 0
Expected output: 3 passed, 0 failed
:::

Agree on one missing-data response, such as `Unknown test result`, and write it next to the green fixture. Keep that contract for Day 30. If using a different tool, save one equally concrete pair of input and expected output.

::: takeaway
Start with one input, one expected result, and a clear answer for missing evidence.
:::
