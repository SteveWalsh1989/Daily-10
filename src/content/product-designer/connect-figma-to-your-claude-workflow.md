Send Claude one frame and one question. The lesson works with a screenshot, so you can practice this today even if your team's integration needs approval.

1. **Screenshot path.** Attach `screens/S-02-baseline-selection.png`. If you use your own design, export a single approved Figma frame, then review the export for unrelated work, names, and private text.
2. **Approved Figma connection.** In a safe playground file, select the frame and copy its link to selection. Use the link in your connected Claude surface. Ask for inspection only. Confirm that the tool request targets the selected frame before granting access.

::: screenshot product-designer/baseline-selection

::: prompt Check the selected frame
Inspect the supplied Roomline frame. Identify the selected time, the existing booking, and the primary action using only the attached capture or linked frame. Tell me one part of the save behavior I would need to demonstrate separately. Return your answer in chat.
:::

**Done when** Claude identifies the selected **13:00** time and the existing **10:00** booking separately. Use the [official Claude and Figma setup guide](https://help.figma.com/hc/en-us/articles/39888612464151-Claude-and-Figma-Set-up-the-MCP-server) if you need to connect an approved workspace.

::: takeaway
A scoped frame can ground visual critique. A save outcome needs its own evidence.
:::
