# R-01 · Screen inventory

| Capture                           | Content visible                                                                                                                  |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| S-01 · Baseline start             | A confirmed 10:00 booking, three available options, and an inactive save button before selection.                                |
| S-02 · Baseline selection         | The 13:00 radio is selected and Save new time is active. The booking card still shows 10:00.                                     |
| S-03 · Baseline conflict          | A generic error says “Please try again later.” The 13:00 row says Taken. Save is inactive. Cancel is the only visible route out. |
| S-04 · Recovery variant           | The alert names the taken 13:00 slot, explicitly keeps 10:00, and leaves 11:00 and 15:00 available.                              |
| S-05 · New time confirmation      | The booking summary and booking card confirm 15:00.                                                                              |
| S-06 · Original time confirmation | After cancelling the change, the booking summary and booking card confirm 10:00.                                                 |
| S-07 · Narrow recovery screen     | The 390 CSS px view stacks the booking card above the available times. Both alternatives are readable.                           |

A capture records visible content at one moment. Use R-03 or a fresh run for actions and transitions. Use R-04 or a fresh keyboard pass for focus. Screen-reader announcements need their own check.
