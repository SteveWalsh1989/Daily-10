# Roomline review brief

**Decision.** Is the time-change flow ready for a focused usability check?

**User and task.** A studio member with a confirmed Studio B session at 10:00 needs to move it to 13:00. They can accept 15:00 if 13:00 is taken.

**Constraint.** Keep the original reservation until a new time is confirmed. No new booking, payment, or account details are needed.

**Review criteria.** The conflict explains what happened, confirms whether the original reservation remains, and offers the next valid action in the same flow.

**Out of scope.** Cancellation policy, billing, service performance, actual bookings, and complete accessibility conformance.

**Expected case.** A save attempt at 13:00 deterministically triggers a simulated concurrent-booking conflict. A save attempt at 15:00 should succeed when the option is available. These are fixture behaviors.
