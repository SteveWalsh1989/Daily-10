# R-03 · Baseline and variant interaction log

| Case | Action                                                    | Observed result                                                                                                                                          |
| ---- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1   | Open Baseline, select 13:00, select Save new time         | Generic error appears. 13:00 is marked Taken and unavailable. Save becomes inactive. Alternatives disappear. Original 10:00 remains on the booking card. |
| B2   | Select Cancel after B1                                    | Confirmation shows that the original 10:00 remains. To try another time, a person must start over.                                                       |
| V1   | Open Recovery variant, select 13:00, select Save new time | The specific error appears. 10:00 is stated as confirmed and 11:00 and 15:00 remain selectable.                                                          |
| V2   | Choose 15:00 after V1, then select Save new time          | Confirmation and booking card both show 15:00, under the same booking ID.                                                                                |
| V3   | Trigger V1 in a fresh run, then select Cancel             | Confirmation and booking card both show 10:00 under the same booking ID.                                                                                 |

Scope: local Roomline prototype, synthetic conflict. No production service, network timing, or screen-reader behavior was checked.
