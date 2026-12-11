# Safety gate · D2 · 2026-04-09

The onboarding PM and messaging engineer approved a 24-hour cooldown per invite ID after a resend is queued. A retry of a failed queue request does not start the cooldown. During cooldown, show a clear explanation and the next available resend time. The gate is required for pilot entry.

Monitoring must count cooldown-blocked attempts separately from queued resends. Baseline, pilot audience, open uplift target and deferred reminders remain as recorded previously.
