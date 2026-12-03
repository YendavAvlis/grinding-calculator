# Injustice grinding dashboard — V10

## Upgrade from V9
1. Export a JSON backup in V9 and keep it safe.
2. Extract this ZIP. Replace the existing application files with all files in the `grinding-calculator` folder, at the same address/origin. Keep a copy of your old source if desired.
3. Open the page and confirm your current BR, teams, records and season history. If the data does not appear, use Restore backup and import the V9 JSON file. Restoration replaces current data after confirmation. Versions 7–10 are accepted.

## What's new
- **Overview**: season goals, quick ladder entry, two-team comparison and recent changes; choose visible sections and optionally open Overview at startup. Calculator remains the initial view by default for returning users.
- **Inventory links**: character autocomplete and owned gear selection. Manual name/loadout entry remains possible. Confirmed owned items may synchronise their known elite, level, evolution and gear upgrade values into exact-name matching current builds. Auto-sync is on for new confirmed inventory saves/team edits; it can be turned off in Inventory. Use Sync all owned items to apply previously saved items after confirmation. No inventory import automatically verifies ownership or equips gear. Existing historical build snapshots remain unchanged. New snapshots include known level/evolution/upgrade values; old snapshots lacking those details remain unknown rather than being backfilled.
- **Quick log**: team, mode, fights won, actual total BR, optional manually entered minutes and notes. Uses the active season and today's local date. The optional add-BR checkbox starts unchecked to prevent duplicate credit. Full detailed logging remains available.
- **Season goals**: fixed daily plan based on season start/end dates (end exclusive), current leaderboard BR, today's logged BR, current remaining daily target and per-day differences. Blank log days are unknown; logged BR may differ from leaderboard BR.
- **Comparison**: two teams, mode, season, and current-build-only filter; completion, fight win rate, average BR, total BR and weighted BR/min. Small samples are flagged.
- **Activity**: before/after team and inventory changes recorded from V10, with filter and CSV export. Older activities are not fabricated.
- **PWA**: manifest, local app icons and service worker. Use the full source folder on localhost (e.g. Live Server) or HTTPS. Open the Overview tab and use the install button when offered, or your browser's installation menu. On iOS Safari, use Share > Add to Home Screen where supported. After first successful online load and service-worker installation, the app shell can be served offline. Data stays in localStorage, not the service worker cache. Standalone HTML is offline-capable but is not the installable PWA. Browser support and policy vary. Installing from a different origin does not automatically migrate data; export/restore a backup.

## Exclusions and assumptions
No battle timer or energy management. Duration is manual; planner still uses previously logged durations. No automatic Notion sync. Existing calculator fixed completion-bonus assumptions are unchanged. No external dependencies or server-side database. Preferences, inventory metadata and activity are additive; V7/V8/V9 storage keys are preserved. Confirmed inventory updates affect matching current team builds only; no retrospective inference for old logs.

## Testing
Node syntax checks for script.js, tracker.js and sw.js. Chromium DOM tests in a simulated storage environment: roster import, inventory ownership/elite/level sync, quick log, optional BR addition, immutable historical snapshot, activity history, preferences, simulated reopen, and mobile width. Native URL navigation blocked by administrator restrictions; installability and offline service-worker caching were not end-to-end tested.
