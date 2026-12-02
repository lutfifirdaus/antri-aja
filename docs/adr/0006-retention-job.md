# 0006. Retention: one function, hourly job, anonymize in place

Status: accepted (2026-12-02)

## Context

Participant name and phone must not be kept longer than needed. The app has no Redis and no scheduler, and `events` has no end date.

## Decision

- Add `events.endedAt`, set by the admin in "Setelah acara". If it is never set, the event counts as ended 30 days after its last registration or check-in.
- Participant personal data is deleted **14 days after the event ended**. `pin_attempts` rows are pruned after 24 hours.
- One function, `runRetention()`, does the work. A small `retention` service in `compose.yaml` calls it hourly. The admin's "Hapus sekarang" button calls the same function.
- Deletion **anonymizes in place**: name becomes "[dihapus]", phone is cleared, the token is invalidated, `anonymizedAt` is set. Tickets and timestamps stay for statistics.
- Every export, delete and retention run is recorded in `data_requests` without personal data, kept 12 months. The 12 months is our choice, [PERLU DICEK AHLI HUKUM].

## Consequences

- Phone numbers stay for up to about 44 days in the worst case (never ended, then 30 + 14 days).
- A row delete would have cascaded to tickets and lost the history, so we scrub instead.
- If the `retention` service stops, data lingers. The compliance docs must tell self-hosters to keep it running.
- Permen Kominfo 20/2016 Pasal 15(3)(b) asks electronic system operators to keep personal data at least 5 years where no sector rule exists. We delete after 14 days anyway, because UU PDP requires deletion when the purpose ends. Whether the old rule still applies is [PERLU DICEK AHLI HUKUM]; a lawyer should answer before launch. See `docs/research/uu-pdp-open-items.md`.
- The Privasi text says participants under 18 need a parent or guardian's consent. The form does not check age.
