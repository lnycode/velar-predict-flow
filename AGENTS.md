
- Never fall back to random or invented values when real data (weather, entries) is missing; render an empty state. Why: users must only see their own real data.
- Attack mode (/sos) lives outside the app chrome and inserts the episode at start, then updates it on end. Why: the start time survives app closure.
- Personal scores (e.g. src/domain/vulnerability) return null without personal data. Why: no generic baseline is shown as if it were the user's.
