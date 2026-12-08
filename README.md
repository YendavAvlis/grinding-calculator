# V13.9.0 — Resource Transaction Ledger

Upgrade directly from V13.8.1. Export a JSON backup, finish active or paused timers, then upload all patch files to the repository root. Keep vendor and existing catalogues unchanged. Open Intelligence Studio → Resource transaction ledger (or search “ledger”).

## Workflow

1. Reconcile: enter the observed in-game opening balance for each tracked resource. Unknown is not zero. Existing resource-advisor planning balances can be copied for review but are not automatically treated as confirmed inventory.
2. Transactions: record received income or actual expenditure; quick single-resource entry or show all resources for atomic multi-resource postings. Optional farming minutes support income/hour estimates. Corrections retain the original and a reversal entry. Negative or unknown balances and invalid records are rejected. No game actions are performed by this PWA.
3. Budgets & goals: reserve explicit amounts toward savings targets and set calendar-month spending limits. Goal reservations are additional to existing investment-advisor reserves, not spending. Real expenses and reconciliations may cause reserve shortfalls; the overview flags them and spendable funds clamp to zero. Monthly limits are advisory, not a restriction on actual game transactions.
4. Analytics: seven-, thirty-, ninety-day reports by resource, D3 income/expense bars, balance history, spending donut and category totals, average income, savings rate, monthly budget remaining, and timed farming rates. Opening balances, reconciliation adjustments and reversed transactions do not count as income or expenses.
5. Forecast: choose target and weekly income/expense or use recorded averages since the opening balance (up to 30 days). This is a constant-rate scenario, not guaranteed earnings.
6. Investment ROI: choose a confirmed expense, team, battle mode and before/after date window. Timed logs measure observed BR/hour, completion rate and mean duration; the purchase date is excluded. Different builds, opponents and sample sizes can confound comparisons. No causal ROI is claimed.
7. Integrations: acquisition and resource-advisor candidates open editable expense drafts; events open reward drafts; character roadmap opens a savings-goal draft. No transaction is posted until confirmed. Acquisition and Unified Strategy use ledger-confirmed balances and goal reservations, with planning balances retained only for resources without opening records. Existing advisor reserves remain separate. The ledger never changes character/gear ownership or Battle Rating. Cost estimates and forecasts never deduct actual resources.

Data: the additive `dashboard.ledger` field uses the existing localStorage key and existing JSON backup envelope. Strict validation rejects invalid ledger imports; older backups initialize an empty ledger. A corrupt stored ledger is preserved as `ledgerRecovery` and new ledger writes are blocked. Backups are full replacements, not merges. Maximum 5,000 transaction records and 100 goals; history displays up to 100 matches at once. All balances are non-negative integers up to one billion. No external dependencies, cloud sync, automatic game extraction or automated deductions. Use the same browser origin and avoid clearing site data. Cross-tab concurrency is not addressed by this patch.

Tests: `npm test` (includes `test:ledger`). Chromium interaction checks with the real source scripts and simulated localStorage covered opening balances, transactions, goals, budgets, charts, forecasts, advisor integration, reconciliation, reversal, reload, and 28 panel/viewport layout checks. Real installed PWA/service-worker and device acceptance tests remain outstanding.

---

# Injustice Dashboard — V11.6

## V11.6 — Performance-based Team Optimisation

Upgrade from V11.5 by exporting a backup and uploading the six patch files to the same GitHub Pages directory: `index.html`, `tracker.js`, `performance.js`, `sw.js`, `package.json`, plus `README.md`. Keep the existing `vendor/d3.min.js` and all other application files. The full source archive intentionally omits the D3 vendor directory; keep your existing copy or run `npm install` and `npm run vendor:d3`. Do not upload node_modules or personal backups. The standalone HTML uses native SVG and is not an installable PWA.

Open **Session planner → Performance-based team optimisation**. The new panel is separate from the original session planner. It reads saved logs without changing them, including incomplete attempts. Default eligibility: Active/Retest teams, current matching build snapshots, at least 5 timed attempts, 70% timing coverage, and Wilson 95% completion interval lower bound at least 50%. The user may change the thresholds, select observed completion instead, and filter by season, inclusive dates, mode and exact logged opponent faction tag. Unknown or older build snapshots are excluded from current-build recommendations. All-build scope is review-only. Snapshot matching uses the existing build key; unknown fields do not prove that a build was identical in the game.

BR/hour = 60 × sum of BR from timed records / sum of minutes from timed records. Completion uses all matching records; untimed records are not used for efficiency or rotation BR/time projections. The Wilson interval measures uncertainty in recorded completion, not efficiency or predicted wins; correlated attempts and selective logging can invalidate its nominal coverage. Best mode per team is the highest qualifying observed BR/hour. The multiple-choice knapsack selects at most one ladder per team, maximising projected BR within the time budget using rounded-up mean durations and timed mean BR. Daily pace uses current calculator target, current BR and remaining days. Repeated rotations are illustrations, not a schedule or guarantee: no energy, availability, gear switching or other downtime is modeled. The historical detail includes all recorded builds for the selected team/mode, with daily weighted BR/hour through the existing D3/SVG chart helper; comparisons do not establish causal upgrade benefits. The faction tag applies to the whole logged ladder, not necessarily every fight. No new storage fields are required; existing filters are session-only. Existing backup format remains compatible.

Tests: Node numerical checks and Chromium with synthetic logs and simulated localStorage at 1440, 390 and 320px; checked ranking, missing timings, low samples, confidence threshold, build filtering, opponent/date filters, historical detail, plan budget, log edit recomputation, and retained log count. The real D3 branch and installed Android PWA cache update were not tested. The engine does not learn counter-strategy weights or predict combat results; previous synergy and counter engines are unchanged.

---

Historical release notes below (earlier implementation and packaging descriptions may no longer apply).

# Injustice grinding dashboard — V10.4

## V10.4: linked analytics and optional local D3 v7

All V10.3 screens are retained. Analytics now has inclusive date and measured-power range filters shared by its charts and summary KPIs. Select a recorded date in the 12-week activity calendar to filter the charts; use Reset date and power filters to clear that selection. The gear/build comparison retains its own filters.

New views: power vs BR/min scatter with least-squares trend (minimum five complete, nonconstant observations), activity calendar, BR/min box plots (minimum five timed attempts per mode), BR histogram, pairwise Pearson correlation matrix, grouped mode completion/win-rate bars, and radar comparison (Overview → Compare two teams). The radar's BR metrics are relative to the stronger of the selected teams, while rates use absolute percentages. No unrecorded duration, power or leaderboard BR is imputed. The trend describes correlation, not a causal optimum.

### Enable D3.js on your computer (recommended before deployment)

The modern D3 package was not retrievable in the development environment. The included `vendor/d3.min.js` is explicitly a placeholder, **not D3**. Everything except the D3-specific drag brush works through the native SVG fallback immediately. The D3 integration uses v7 scales, path generation, colour interpolation, quantiles, axes and the brush. Its actual D3 branch has not been browser-tested here.

Open a terminal inside `grinding-calculator` with Node.js/npm and internet access, then run:

```sh
npm install
npm run vendor:d3
```

The script copies pinned D3 v7.9.0 and its license from the installed package into `vendor/`. Reload and check Analytics → Linked analytics filters for the engine status. When D3 is present, the scatter chart also shows a draggable power-range brush; numeric filters are always available. No runtime CDN is required. Do not publish `node_modules/` or personal JSON backups. Upload the application files and the entire `vendor/` folder (including license) at the same paths on GitHub Pages; package.json and vendor-d3.cjs are development tools, not runtime dependencies. Existing browser storage keys are preserved. The service worker now pre-caches analytics.js and vendor/d3.min.js and uses the v10.4 cache identifier. Export a backup before upgrading. The standalone HTML distributed here uses native SVG fallback and does not include D3 or PWA installation files.

Testing: automated Chromium with synthetic logs and simulated localStorage verified linked filters, invalid filters, trend, calendar selection, histogram counts, box plot thresholds, correlation, radar, mobile layout and V10.3 chart/timer/matchmaking regression workflows. Real D3 rendering and Android PWA caching/installation are not verified. Energy management remains excluded.

## Upgrade from V10.1 (or V7–V10)
1. Export a JSON backup in your installed version and keep it safe.
2. Extract this ZIP. Replace the existing application files with all files in the `grinding-calculator` folder, at the same address/origin. Keep a copy of your old source if desired.
3. Open the page and confirm your current BR, teams, records and season history. If the data does not appear, use Restore backup and import your saved JSON file. Restoration replaces current data after confirmation. Versions 7–10, 10.1, 10.2, 10.3 and 10.4 are accepted.

## What's new
- **Overview**: season goals, quick ladder entry, two-team comparison and recent changes; choose visible sections and optionally open Overview at startup. Calculator remains the initial view by default for returning users.
- **Inventory links**: character autocomplete and owned gear selection. Manual name/loadout entry remains possible. Confirmed owned items may synchronise their known elite, level, evolution and gear upgrade values into exact-name matching current builds. Auto-sync is on for new confirmed inventory saves/team edits; it can be turned off in Inventory. Use Sync all owned items to apply previously saved items after confirmation. No inventory import automatically verifies ownership or equips gear. Existing historical build snapshots remain unchanged. New snapshots include known level/evolution/upgrade values; old snapshots lacking those details remain unknown rather than being backfilled.
- **Quick log**: team, mode, fights won, actual total BR, optional manually entered minutes and notes. Uses the active season and today's local date. The optional add-BR checkbox starts unchecked to prevent duplicate credit. Full detailed logging remains available.
- **Season goals**: fixed daily plan based on season start/end dates (end exclusive), current leaderboard BR, today's logged BR, current remaining daily target and per-day differences. Blank log days are unknown; logged BR may differ from leaderboard BR.
- **Comparison**: two teams, mode, season, and current-build-only filter; completion, fight win rate, average BR, total BR and weighted BR/min. Small samples are flagged.
- **Activity**: before/after team and inventory changes recorded from V10, with filter and CSV export. Older activities are not fabricated.
- **PWA**: manifest, local app icons and service worker. Use the full source folder on localhost (e.g. Live Server) or HTTPS. Open the Overview tab and use the install button when offered, or your browser's installation menu. On iOS Safari, use Share > Add to Home Screen where supported. After first successful online load and service-worker installation, the app shell can be served offline. Data stays in localStorage, not the service worker cache. Standalone HTML is offline-capable but is not the installable PWA. Browser support and policy vary. Installing from a different origin does not automatically migrate data; export/restore a backup.

## Exclusions and assumptions
Energy management remains excluded. Duration can be manually entered or transferred from the battle timer; planner uses logged durations. No automatic Notion sync. Existing calculator fixed completion-bonus assumptions are unchanged. No external dependencies or server-side database. Preferences, inventory metadata and activity are additive; V7/V8/V9 storage keys are preserved. Confirmed inventory updates affect matching current team builds only; no retrospective inference for old logs.

## Testing
Node syntax checks for script.js, tracker.js and sw.js. Chromium DOM tests in a simulated storage environment: roster import, inventory ownership/elite/level sync, quick log, optional BR addition, immutable historical snapshot, activity history, preferences, simulated reopen, and mobile width. Native URL navigation blocked by administrator restrictions; installability and offline service-worker caching were not end-to-end tested.

## V10.1: Matchmaking power
Open **Matchmaking** beside Calculator. Pick a roster team (names only are loaded), or a custom what-if team. Type the damage and health shown on each card. The weighted power is calculated from descending combined stats (60%, 30%, 10%). The target is editable; 120,000 is an approximate community benchmark, not a guaranteed opening BR value. Missing values produce no estimate. Sample values are illustrative only. Saved team stats in V10.1 were separate from inventory and historical logs; in V10.2 confirmed matching inventory stats can be reused and explicitly saved from the calculator. if names, promotions or recorded levels change, re-enter all six current values. Stats, selected team and target persist in the existing dashboard localStorage record and are included in JSON backups. Clearing stats affects only the selected calculator scenario. V10.1 backups should be restored in V10.1 or later. Cache name updated for PWA upgrades. V10.2 adds the battle timer; energy management remains excluded.

V10.1 tests: Chromium DOM interactions passed for blank/invalid stats, exact 120k example, automatic ordering, custom target, simulated storage restoration, roster import, independent saved-team inputs, backup export, stale-build handling and 390px mobile width. Native navigation remains blocked by the test environment, so actual browser persistence and PWA cache updates are not verified end to end.

## V10.2: Matchmaking strategy and battle timer
- Inventory: manually enter displayed card damage and health. Exact name, elite and level must match for reuse. Stats are cleared on editing those identity fields; enter the new values yourself. Saved team calculator entries take precedence until explicitly reloaded from inventory.
- Matchmaking: load or save matching confirmed inventory stats; record explicit power checkpoints; compare all teams and recorded power bands. New battle records capture available current team power; older records remain unknown. No historical stats are backfilled.
- Simulator: copy current stats and enter hypothetical future damage and health; no automatic promotion multipliers or changes to inventory. The contribution breakdown and delta to target support power balancing.
- Team builder: searches combinations of three distinct confirmed owned characters with complete stats; up to 200 eligible characters, shows the 20 closest to the chosen target within your range. Does not account for synergy, gears, or reliability.
- Battle timer: select a team and mode, Start, Pause/Resume, Stop, then Use in quick log or detailed log. Time is based on timestamps, including background/closed time while running; pause for breaks. Duration transfers rounded to 0.1 minute, minimum 0.1, maximum 1440. Stopped time persists until recording the transferred ladder or resetting; unsaved form drafts are not persisted. Review fights won and actual BR before saving. No timer-triggered automatic BR credit.
- V10.2 uses the existing storage keys and a new v10.2 service-worker cache name. Backups contain inventory stats, power history, battle power and timer state.
- Tests: Chromium DOM tests using simulated localStorage passed V10.1 regression, sample calculation, invalid inputs, team isolation, stale-build guard, simulator, inventory stat save, combinations, history, timer pause/resume/reopen/transfer, timed log power, comparison and mobile width. Native Android installation/update and offline caching remain unverified.

## V10.3: interactive data visualisation

- **Overview → Season goals**: cumulative logged BR versus the fixed cumulative target. Missing logged days create gaps rather than asserting no play. **Compare two teams**: grouped bars for completion / fight win rate and weighted BR/min, respecting all existing comparison filters.
- **Analytics**: daily earned BR columns and daily weighted BR/min line, using the season, mode and team filters. Existing charts and tables remain.
- **Matchmaking**: power vs BR/min scatter (one dot per timed ladder with known recorded power, with 110k/120k guide lines), current team power columns, checkpoint line chart with a team selector.
- **Season insights**: recorded leaderboard BR and cutoff over time, dashed cutoff projection only when the existing forecasting criteria are met; season comparison columns.
- Tap, hover or keyboard-focus marks to read exact values; toggle series using the legend, or expand View chart data. On narrow screens, scroll within the graph. No demo data is inserted.
- Native SVG charts in `charts.js`, no external libraries or CDN. Upload **all ten application files** including the new `charts.js` and updated `sw.js` to the existing GitHub Pages root. The service worker pre-caches `charts.js`; the storage keys are unchanged. Export a backup first. V10.3 JSON backups use version 10.3 and restore previous supported versions.
- Battle timer remains; no energy management. Charts are descriptive, not proof of causal effects. Older logs missing historical power remain unknown.

## V10.5 — Presets, upgrade impact and mobile navigation

**Upgrade an existing V10.4 GitHub Pages installation:** Export a JSON backup. Copy the contents of this package's `grinding-calculator/` folder over the published application files. **Keep your existing `vendor/` folder, including the real D3 v7.9.0 distribution and licence.** This upgrade ZIP intentionally omits the vendor directory to prevent replacing your working D3 library with a placeholder. Keep `package-lock.json` if present. If installing from scratch, run `npm install` and `npm run vendor:d3` in the extracted project folder before deployment. Never commit `node_modules/` or your personal backups. The v10.5 service worker expects `vendor/d3.min.js` to exist. Commit, wait for GitHub Pages deployment, and reopen the PWA online. Do not clear browser storage. The standalone HTML uses the native SVG fallback; the deployed multi-file app retains local D3 integration.

- **Gear presets:** Select a saved team; the current gear assignment is prefilled. Enter a name, edit comma-separated gear slots (max three per character), and save. Apply or edit a preset from the saved list. Application matches character names, not slot order, and blocks incompatible rosters. Applying changes gears only; recorded elites, levels and historical battle snapshots remain intact. Gear upgrade state comes from currently confirmed gear inventory where available. Duplicate gear within a character is rejected; across characters requires confirmation of extra copies. Presets are included in backups.
- **Upgrade impact:** Choose team, mode, season, before build and after build. Compare observed completion, fight win rate, average BR, weighted BR/min, measured power and sample counts, alongside exact recorded build snapshots. Low samples and overlapping dates are flagged. The existing promotion simulator handles hypothetical stats; no automatic promotion multiplier is assumed. Changes are descriptive rather than causal.
- **Battle log:** Search by team, notes, opponent or date, and filter by team, result, season or mode. Select all matching records or individual rows, bulk correct date, season or faction, export selected CSV or delete selected records with confirmation. Selection is limited to matching records. Individual Edit remains available for BR, wins, time and other fields. Historical build/power is preserved for same-team corrections; changing a historical record's team clears its build/power rather than attributing today's stats to an old battle. Changes and deletions never adjust the manually maintained calculator BR automatically. Review leaderboard BR after corrections.
- **Mobile:** Sticky shortcuts for Overview, Timer, Log and Analytics plus an all-sections dropdown for every view, including the two new tabs. The desktop tab bar remains unchanged except for the two added sections.
- Storage keys unchanged. V10.5 export version and validated gear presets added; previous backup formats remain accepted. No energy management. Automated Chromium checks using synthetic records and simulated storage passed the new workflow; D3 distribution and native Android PWA caching were not tested in this environment.

## V10.5.1 — Navigation icons
Inline SVG icons on the four mobile shortcuts and all desktop navigation buttons. No external icon library. Update index.html, style.css and sw.js at the same site address; preserve vendor/d3.min.js. The package version is 10.5.1; the compatible backup schema remains 10.5. Export a backup before updating.

## V10.5.2 — Stacked navigation icons
Desktop and mobile navigation icons sit above their labels, with a 6px gap. Update the application files in place, preserving vendor/ and local data.

## V10.5.3 — Battle Timer UI
Scoped timer styles: 16px field gaps, 8px label spacing, dark dropdowns with chevrons, 12px button gaps and separated logging actions. Mobile fields stack and timer buttons form two columns. Timer logic, storage keys and D3 integration unchanged. Preserve the existing vendor/ directory.


## V10.5.4 — Recorded ladder and filter UI

Scoped CSS refinement matching V10.5.3 Battle Timer: dark 48px selects with chevrons, 8px label gaps, 16px field gaps and 12px bulk action gaps. Applies to Battle log recorded-ladder filters and Manage recorded ladders, Performance analytics Team, and Activity history Filter. Bulk fields/buttons stack at narrow widths. No application logic or localStorage keys changed. Preserve your installed vendor/ directory; the upgrade does not contain it. PWA cache updated to v10.5.4.

## V10.5.5 — Promotion simulator spacing

Added a 16px top margin to the Open promotion simulator button in Upgrade impact. No functional changes. Keep the existing vendor directory and browser data.

## V10.6 — Adaptive navigation

At viewport widths above 900px, the grouped desktop sidebar can collapse to icons. At 900px or below, a fixed bottom bar provides four shortcuts and a More sheet with all 17 sections. Customise the four shortcuts from the More sheet; preferences are device-local (`injustice-dashboard:navigation:v1`), separate from dashboard records and not included in JSON backups. Existing calculator and dashboard storage keys are unchanged. Keep the existing `vendor/` directory with D3.js and replace the changed application files at the same URL. Export a backup before upgrading. No new dependencies. The service worker cache is `injustice-dashboard-v10.6-shell`.

## V10.6.2 — Matchmaking field styling

Based on the confirmed V10.6 release (not the cancelled V10.6.1 patch). The promotion simulator, history selector and optimal team builder now use the Battle Timer field style, 8px label spacing, 16px field gaps and responsive stacking. No calculation or storage changes. Keep your existing vendor directory; replace files at the same URL. Cache: `injustice-dashboard-v10.6.2-shell`.

## V10.6.3 — Matchmaking styling delivery fix

Based on V10.6.2. The page includes scoped critical form styles after its stylesheet and uses versioned asset URLs. The service worker precaches version-specific assets with cache reload and preserves browser localStorage. Deploy all patch files together; retain vendor/d3.min.js. Export a JSON backup first. Reopen online after deployment; no need to clear site storage.

## V10.6.4 — Corrected ladder attribution

Editing a ladder to change its team now asks whether the selected team's current build exactly matches the historical battle. Confirm to record a deep copy of that build; decline to retain an unknown build, without losing the team correction. Previously reassigned logs with unknown builds can be repaired by editing and saving again. Historical matchmaking power is never inferred from current stats. Current-build comparison explicitly reports excluded unknown and different builds. Uncheck Current builds only to include all matching team records. Editing does not alter calculator BR. Existing data keys and backup format are unchanged. Keep the existing D3 vendor folder.

## V11.0 — Character Intelligence Engine
- Inventory → Character catalogue: 144 playable cards (13 Bronze, 17 Silver, 108 Gold, 6 Metal). Search, rarity filter, base damage and health, and listed credit prices. Catalogue data is not an ownership claim. Open a card in the inventory form; new entries default to unverified. Existing matching inventory records can be edited without renaming them. Some old shorthand names are recognised; use the explicit catalogue selector if not matched.
- The estimator uses separate level and promotion factors for damage and health. Set support bonuses (0–35% for each stat) and base augment points (0–300 each). Default zero is an assumption, not a statement about your account. Metal: E0–E7/L1–50; other rarities: E0–E10/L1–60 with breakthrough eligibility (E8+ requires L50+, L51+ requires E8+). Estimate card stats, not combat damage; passives and gear excluded. Game rounding may differ by a small amount.
- Matchmaking → Catalogue team power estimator: choose a saved team or three cards; set level, elite, support and augment assumptions, and optionally transfer hypothetical values into the existing Promotion simulator. Actual recorded stats remain separate; no estimate is silently saved to inventory or attached to battle history. Current measured team power is displayed separately if available. Scenario inputs are temporary, not persistent.
- Optimal team builder: measured only by default. Opt into estimated missing stats for confirmed owned inventory cards with valid known level and elite. Uses entered support percentages and zero augments; estimated candidates are marked in results. No synergy or affordability prediction.
- `characters.json` is the reference data; `characters.js` includes the same data for offline/standalone use and the estimator. If updating the data, keep both in sync. Names, base statistics and listed credit prices transcribed from https://injustice-mobile.fandom.com/wiki/Characters (search-indexed table retrieved 2026-12-04; community source). Scaling sources: https://injustice-mobile.fandom.com/wiki/Level , https://injustice-mobile.fandom.com/wiki/Promotion?page=2 , https://injustice-mobile.fandom.com/wiki/Damage , https://injustice-mobile.fandom.com/wiki/Health . Data attribution: Injustice Mobile Wiki contributors, CC BY-SA where applicable. Direct promotion availability is not inferred from price. Passive ability descriptions, acquisition details and faction eligibility are not supplied in this release.
- Upgrade: export backup first, overlay files at the same published address. Keep your installed `vendor/d3.min.js` and license; do not replace the vendor directory or upload node_modules. V11 caches both character files for offline use. No localStorage key changes; catalogue and scenario data are separate from actual logged results. Standalone file uses SVG fallback. Native PWA install/update not verified here.

## V11.1 — Character Synergy Engine
- Inventory → Character catalogue: selected card's curated passive summary, compatibility tags and suggested roles, with community reference. All 144 cards remain in the stat catalogue; 56 have initial reviewed profiles. Other profiles are explicitly unknown. Tags are conservative and may be incomplete.
- Matchmaking → Catalogue team power estimator: select any three distinct cards or load a saved team. Synergy analysis does not need valid stat inputs and never modifies measured statistics, inventory, matchmaking power, or battle history.
- Optimal team builder: default ranking remains closest to target. Optional passive synergy ranking, required owned card, and full reviewed-profile filter. Search is restricted to confirmed owned and stat-eligible cards, respects the chosen power range, and retains the measured/estimated distinction.
- Score: 2–4 heuristic points per modeled directional interaction, 2 per filled distinct role (carry, utility, support), −2 for Raven/Rebirth + Ninja Nightwing drain timing conflict. Same faction does not itself score. Scores are not percentages, actual combat bonuses or win predictions. Conditional effects do not simulate gear, enemy behavior, dark passive upgrades, or player skill. Missing profiles are unscored, not necessarily weak. Partial evidence can bias rankings; use full coverage filter or inspect explanations.
- Sources: https://injustice-mobile.fandom.com/wiki/Teams and linked card/community pages in synergy.json. Profile summaries are selective, not exhaustive; role labels and weights are design choices. No official game API.
- Deploy by exporting a backup and overlaying project files at the same URL. Keep existing vendor/d3.min.js. New files synergy.js and synergy.json must be deployed; V11.1 versioned URLs and service worker cache include them. No schema/storage migration.

## V11.2 — Support Card Management
- Inventory → Support card management: 80 damage/health cards (10 global, 70 family-specific across 35 families). Reference names, bonuses, prices: https://injustice-mobile.fandom.com/wiki/Support_Cards. Shared family mapping covers all 144 catalogue variants, not combat faction membership.
- Record Unknown, Owned, or Not owned. Unknown cards contribute zero, so estimates can understate actual stats; no ownership is assumed. Global +25% and family +10% stack to +35% each stat. Alliance cost separates confirmed missing and unknown. No purchasing functionality, energy or XP tracking.
- Recorded ownership is default in catalogue estimator, team power estimator, inventory preview and missing-stat builder mode. Manual scenario override retained. Each estimate shows applied bonuses and unknown count. Transfer estimates to promotion simulator using existing button. Measured values and historical logs are untouched; manually remeasure after actual purchases.
- Ownership lives in dashboard.supportOwnership, included in existing JSON backup/restore; older backups without it start unknown. Existing backup envelope version stays 10.5. New support data and JS are included in versioned cache. Deploy overlay after export; retain vendor/d3.min.js.

## V11.3 — Gear Intelligence Engine
Inventory → Gear catalogue: 87 paired base/evolved gear records (unreleased Crown of Krypton excluded), 41 numeric effect profiles, 24 exact shard schedules, role tags for reviewed profiles, alias-aware inventory selection, cost and shortfall scenarios, side-by-side effects, and distinct-slot set checking. Missing effects, evolution fees, or shard schedules remain unknown. Intermediate effects are linear planning estimates, not verified game formulas. Gear effects are separate from matchmaking and measured character stats. Existing inventory names and histories are never migrated automatically. The catalogue uses community reference data (https://injustice-mobile.fandom.com/wiki/Gear); per-item source links in gears.json. Upgrade resources are scenario inputs only. Keep existing vendor/d3.min.js.

## V11.4 — Gear and character synergy
Open Gear presets → Team gear optimizer. Select a saved team, combat role per member, actual unlocked slots (0–3) and optionally reserve gear. Only unique confirmed owned catalogue families are eligible. Unknown stages use conservative unlocked effects; unreviewed profiles score zero. Existing gear records and historical snapshots are not changed by a search. Prepare a preset, review and save it, then explicitly apply it using the existing preset action.

The heuristic weights favor effect categories appropriate to SP1/SP2/basic carries, tank, utility and support. Curated conditional interactions include Tantu Totem + Death Cart, Death Cart + Ibistick/Claw, and reviewed character mechanics. Set scoring is conservative and requires confirmed evolution. Search enumerates up to 3 slots per member from a shortlist (top 16 positive individual fits plus reviewed set pieces), then uses a beam of 100 partial assignments and up to 60 feasible options per state; results are not guaranteed globally optimal. It returns up to five distinct loadouts (one recommendation and up to four alternatives). Upgrade opportunities compare gain per credit to evolution/max; missing shard schedules remain unknown. Existing gear profiles are incomplete; scores are not predictions of combat outcomes.

Sources: existing V11.1 and V11.3 catalogue references; https://injustice-mobile.fandom.com/wiki/The_Master%27s_Death_Cart ; https://injustice-mobile.fandom.com/wiki/Claw_of_Horus ; https://injustice-mobile.fandom.com/wiki/Tantu_Totem ; https://injustice-mobile.fandom.com/wiki/Batgirl/Arkham_Knight ; https://injustice-mobile.fandom.com/wiki/Batgirl/Cassandra_Cain .

Deploy by replacing files in the existing repository and keeping vendor/d3.min.js. Export backup first.

## V11.5 — Opponent Counter-Strategy Engine

Open Opponent analysis. Select up to three enemy cards and their observed gear forms; unknown and confirmed empty are separate. Example faction lineups never assume gear ownership. Review the 13 curated threat types, conditional counters, source links and passive options in saved teams. Choose your team, combat styles, unlocked slots and reserved gear, then analyze. The counter search reuses the V11.4 shortlisted beam search with matchup-specific scoring adjustments. Scores are heuristic, conservative across all enemies, not win probabilities or guaranteed optima. The current build is compared using recorded gear stages; unverified gear is excluded. Prepare a preset draft and save/apply only after review. Scouting does not alter storage or historical records. Existing opponent history filters provide descriptive ladder counts only. Unmodeled effects, unknown stages, enemy AI and actual passive activation are not simulated.


## V12.0 — Database expansion and validation

- 72 of 144 reviewed passive summaries (16 new), 86 of 87 numerical gear profiles (45 new), 25 of 87 exact fusion schedules (one new: Astro-Harness), 61 of 87 documented or calculated full-upgrade shard totals. Coverage is not full independent validation of existing values.
- Added 38 signature-gear descriptions and full totals from the [4-star table](https://injustice-mobile.fandom.com/wiki/Gear/4_Star); signature effects are reference-only. Individual shard schedules are not inferred from aggregate totals.
- Newly documented conditional effect ranges remain visible but are excluded from generic loadout scoring; existing heuristic interactions remain. Source references in JSON, including [Astro-Harness fusion](https://injustice-mobile.fandom.com/wiki/Astro-Harness?page=2), [Nekron's Scythe](https://injustice-mobile.fandom.com/wiki/Nekron%27s_Scythe), [Brandished Ninjato](https://injustice-mobile.fandom.com/wiki/Brandished_Ninjato), [Mother Box](https://injustice-mobile.fandom.com/wiki/Mother_Box), and individual character pages. Community reference data, not official API. Missing Scarecrow numerical range and 72 passives are outstanding; 62 exact schedules are missing.
- Inventory → Database coverage & validation lists gaps and structural errors without changing user data. Run `npm run validate:data` (no dependencies needed) to validate JSON/embedded JS equality and structural constraints.
- Existing character stats, support cards, storage keys, log snapshots, navigation and D3 vendor directory unchanged. Keep vendor/d3.min.js during deployment. Versioned assets and service worker updated.

## V12.1 — Advanced Promotion Intelligence

Matchmaking → Catalogue team power estimator → Advanced promotion optimiser. Complete a scenario and copy it into the optimiser. Levels, support and augment assumptions remain fixed. Choose maximum planned elite, unlocked limit, spare copies, confirmed direct access and price for each card. Explore mode shows hypothetical outcomes; affordable mode requires confirmed access/copies, unlocked tiers and budget. Exhaustive search ranks by carry or total card damage under the power ceiling; lower power and fewer copies break ties. Metal copy schedule: 1,2,3,3,4,5,6 additional copies for E1–E7. Breakthrough beyond E7 requires level 50 and one unlock per tier. Source: https://injustice-mobile.fandom.com/wiki/Promotion and https://injustice-mobile.fandom.com/wiki/Breakthrough. No pack cost or combat effects inferred; no writes to saved data.

## V12.2 — Resource Investment Engine

More → Upgrade advisor → Resource investment engine. Enter current balances and protected reserves; save explicitly. Add up to 16 candidates from confirmed owned gear, confirmed owned characters, missing support cards, Nth Metal packs or verified manual purchases. Gear cost data is inherited from V12.0; missing costs are excluded from affordable results. Promotion prices, spares and unlocks are user-confirmed; gear/character/support changes invalidate stale candidates. Pack prices (200/400/800 Nth Metal) sourced from https://injustice-mobile.fandom.com/wiki/Nth_Metal_Pack and corresponding Pro/Ultimate pages; random acquisition is not guaranteed, excluded by default.

The exact bounded subset search maximises the sum of user-assigned 1–10 priority points, with at most one option per gear, character or pack goal. Tie-break lexicographically minimises spend across the seven currencies. Unknown balances cannot fund positive costs. Results are hypothetical; no purchases, resource deductions, card upgrades or changes to battle history occur. Manual purchases assume independence and confirmed prerequisites. Saved balances, reserves and candidates use the existing dashboard backup; older backups default to empty plans. Run `npm run test:resources` and `npm run validate:data` for local checks.

## V12.3 — Roster-wide Optimisation

Open **Session planner → Roster-wide optimisation** (More on mobile). Select measured or estimated missing stats, an inclusive matchmaking power range, up to six teams, and the ranking objective. Reserve any cards to leave out. Discovery searches distinct confirmed owned catalogue variants, or only saved Active/Retest lineups using current inventory stats. Duplicate catalogue matches and unmatched names are excluded; estimated missing stats use recorded support ownership and zero augments. The solver searches all eligible triples, uses all qualified triples if at most 3,000 or a top-240 plus per-card top-six shortlist otherwise, then a width-48 beam search to prioritise team count and ranking score. It is not a proof of global optimality. Existing saved-build results are descriptive only, never transferred to new loadouts.

Select a rotation alternative, reserve gear families needed elsewhere, choose combat styles and confirm each member's actual unlocked gear slots (default zero). Gear allocation searches shortlisted gear combinations per member and several member orders with a width-24 beam. Balanced coverage (default) adds 8 ranking points for each of the first three and 3 for each of the next three assigned gears per team, in addition to raw gear fit; maximum-fit mode uses only raw gear points. Neither guarantees evenly filled slots. Each gear family can appear at most once per rotation; alternatives are independent. Default gear pool requires known upgrade stages. Unmatched/duplicate inventory aliases and unreviewed effects are not assumed usable. Scores are heuristic; no combat outcome or BR is predicted. Prepare a team/preset draft only after reviewing the result; nothing is auto-saved or applied by analysis. Plans are transient and must be regenerated after inventory, team, support, or log changes. Saved team/preset drafts use the existing save flows. The established storage schema and D3 vendor path are unchanged.

Deploy the patch over V12.2, retaining `vendor/d3.min.js`. Run `npm run test:roster`, `npm run validate:data`, and `npm run test:resources` for offline developer checks.

## V12.8 cumulative upgrade (V12.4–V12.8)

- Upgrade impact → Statistical experiment laboratory: saved plans, exact build cohorts, same mode/season, prospective A/B balance suggestions, target samples, Wilson intervals, exploratory Fisher exact test and seeded bootstrap BR/hour difference. Results are observational unless gameplay is controlled.
- Session planner → Predictive battle engine: current-build-only forecasts, mode pooling, minimum samples and timing coverage; no untested build forecast.
- Session planner → Adaptive strategy learning: regularized two-feature completion model, time-separated validation, held-out Brier baseline comparison, advisory adjustment capped at ±10 percentage points. No automatic replacement of core weights.
- Insights → Advanced season intelligence: 4+ cutoff checkpoints over 24 hours, median/quantile growth scenarios, high scenario plus reserve, optional hours estimate, explicit target confirmation. The default 18:00 closing time when only a date is known is a placeholder.
- Inventory → Screenshot intelligence: local Tesseract.js 6.0.1 OCR (downloaded on demand from jsDelivr, English language data), or manually pasted text; reviewed suggestions prepare existing inventory or ladder drafts. Image and raw OCR text are not persisted. Internet required initially; offline recognition not guaranteed. Icon-only stats, unclear OCR and missing labels need manual entry. No changes until existing form is saved.

All prior V12.3 features and storage keys remain. Export a backup before updating. New experiment plans are additive fields in the existing dashboard backup. Keep `vendor/d3.min.js` intact.

Tests: `npm run test:advanced`, `npm run test:roster`, `npm run test:resources`, `npm run validate:data`.

## V13.0 — Focused workspace navigation

V13.0 keeps the 17 main navigation sections and 46 original top-level tool panels, with one selected tool visible per section by default. The sticky tool picker opens the current section's tools, with plain-language descriptions and subsection shortcuts. Find tool searches the full directory, including static subsection headings, and is also accessible from More (Ctrl/Cmd+K on desktop). Show all tools on one page restores the previous continuous layout for that section. Your last tool per section is stored in a separate device-local navigation preference; this does not alter the backup schema. Dashboard settings retains the existing Overview panel visibility preferences. Backup controls are under Data & backup in the header.

Existing panel and form DOM nodes are not moved or reconstructed; draft transfers reveal their destination panel before scrolling or focusing. The default tools are the collection, season goals, original session planner, saved gear presets, upgrade impact and recorded opponent analysis where applicable. No algorithm, catalogue, battle record or energy-management change is intended.

Upgrade from V12.8 by replacing the seven files in the V13.0 patch. Keep `vendor/d3.min.js`. Export a backup before upgrading and do not clear site data. The standalone HTML uses the existing SVG chart fallback. Android PWA, live OCR and the real D3.js branch have not been tested in this environment.

### V13.5 — cumulative UX update (V13.1, V13.2, V13.4, V13.5)

Upgrade from V13.0 by replacing the patch files in the existing Pages directory. Keep the existing `vendor/d3.min.js`. Export a backup before deploying. No guided workflows or contextual-help engine is included.

- Essential inputs stay visible; selected optional settings are expandable, retaining their values. Promotion resource controls expand per character. The resource budget editor and detailed season goals are collapsible.
- Use the star in the sticky tool navigation to pin tools/subsections, customise favourites and reopen recent destinations. Find tool also shows favourites and recents.
- Overview > Season goals contains a configurable command centre, including direct leaderboard BR editing through the original calculator field. The update and immediate undo use the existing calculator storage; no battle logs are added. Widgets can be selected/reordered, or choose a preset dashboard profile.
- Settings & backup > Display (also More > Display & dashboard) controls density, font size and enhanced contrast. Inventory actions opens a bottom sheet on mobile, with real sorting/filter shortcuts. Selected primary actions are sticky, tables scroll horizontally, keyboard focus is visible, and actual OCR processing has a loading indicator. Undo is limited to supported BR and preference changes, not deletion of battle records.
- New display preferences are device-local under `injustice-dashboard:ux-plus:v1`; they are not included in the existing JSON data backup. All previous storage and game data schemas are unchanged. Forecasts use the existing cutoff model and configured closing time, which should be verified. Existing intelligence engines and data are unchanged.
- Validation: `npm run validate:data`, `npm run test:resources`, `npm run test:roster`, `npm run test:advanced`.
- Browser interaction tests used Chromium and simulated localStorage at 320, 390 and 1440px. Native Android, live OCR, D3 and full assistive-technology auditing were not verified.

## V13.6 — Performance and loading optimisation

Selected read-only results are deferred while their workspace is hidden, and coalesced until visible. Form selectors, persistence, timer and calculator state remain synchronous. Search uses 120 ms debounce. Chart data tables are generated on expansion. Heavy explicit calculations provide an initial busy state; they still execute on the main thread. Performance diagnostics are available under Data & backup. No change to backup schemas.


### V13.6.1 — More menu spacing
Equal-width utility shortcuts, 12px gaps, 20px separation from the navigation groups, and stacked shortcuts on narrow screens or large text. No gameplay logic or storage changes.

## PWA V13.7.0 — Intelligence Studio

Five new tools are grouped under **Intelligence Studio** in the desktop sidebar and mobile More menu. This is an independent web/PWA release, not an Android APK or native-app upgrade. The original dashboard storage key and existing calculators are retained. No external account, backend, React migration or sync is required.

- **Character acquisition:** all 144 catalogue cards can be selected; nine starter community-reference routes cover Cassandra Cain Batgirl, Arkham Knight Batgirl, Red Son Batman, Deathstroke and Green Lantern. Other routes can be entered/edited/deleted with source, evidence, currency, cost and optional odds. The binomial simulator estimates the probability of at least the requested number of target copies, expected copies, 90% pack count (within 10,000), cost and savings gap against saved resource balances/reserves. The D3 plot uses the same assumptions. No individual drop rates are supplied as fact. First-copy restrictions, current pack availability, and current prices require in-game verification. The simulator assumes independent constant-probability pack openings with at most one target copy per opening.
- **Fight-by-fight:** save a ladder in the existing Battle Log, then select it and annotate each attempted fight with BR, duration, opponent lineup, gear, loss cause and counter notes. The attempt sequence is inherited from the existing completed/defeated ladder model; interrupted ladders need a future separate model. Unknown per-fight rewards may remain blank. Complete BR breakdowns must reconcile with the ladder total. Fight details do not alter the existing log or calculator BR. Edited/deleted ladder records with inconsistent snapshots are excluded from analytics until reviewed or removed.
- **Unified strategy:** choose objective, mode, season, minimum timed attempts, and time budget. Rankings use current-build timed logs only, show completion and historical BR/hour and available measured team power, and combine loss evidence, saved resource recommendations (including stale-candidate checks), roadmap priorities and calendar watches. Existing session/power/counter/advisor tools remain authoritative for their specialised calculations. This is not an exact battle prediction or a joint gear-allocation solver; the simple time-budget scenario assumes repeated historical performance and does not model energy.
- **Event calendar:** manually maintain a month view, event type, start/end, evidence status, source and notes. Suggested watches are opt-in and undated. Confirmed dates require source and start date; the application does not independently validate source contents or fetch live schedules. No notifications are scheduled by this release.
- **Progression roadmap:** one goal per card, elite/level targets, spare copies, priority, notes and manual support/gear/team/testing milestones. Ownership, level and elite milestones derive from uniquely confirmed inventory; promotion copies use the existing promotion engine. Unknown inventory is not treated as proof of absence. Acquisition links open the card's route panel. No actual promotions or game transactions occur.

### Data and compatibility

New records are stored under `dashboard.intelligence` (schema version 1) in the existing localStorage state; existing JSON backups without this field load with empty new modules. New JSON backup exports include the field; imports validate its structural bounds. A single localStorage write persists new module records before publishing them to in-memory state. Invalid legacy intelligence data, if encountered at startup, is preserved under `intelligenceRecovery` in JSON exports and a clean module state is used. Restore now rejects active or paused timers. The existing calculator/dashboard backup format remains version 10.5 for backwards compatibility; app release and service-worker cache are 13.7.0. This release does not replace the entire legacy storage layer with IndexedDB or implement automatic recovery snapshots.

### Run and deploy

1. Export a JSON backup from your existing PWA before updating. Keep the old source and backup separately.
2. Extract the release; from the folder containing `index.html`, run `python -m http.server 8080` and open `http://localhost:8080/`, or deploy all files at the same existing GitHub Pages path. Do not publish only `index.html`; the new JS, existing catalogue data, local D3 and service worker are required.
3. Run `npm test` (data validation and all four engine suites). No new npm runtime dependency is required.
4. For GitHub Pages, first use a branch or backup copy; verify the new version label and test against a copy of your backup before replacing your production site. Existing local data remains tied to browser/origin; changing host/path/browser may require restoring your backup.

### Acceptance checklist (device/browser)

- Open the new Intelligence Studio on desktop and mobile; switch between all five tools, search for them and test mobile shortcuts.
- Select Cassandra Cain Batgirl. Verify the 800 Nth Metal reference, unknown odds, and source. Try hypothetical 20% odds, five packs, one copy: 67.23% and 4,000 Nth Metal. Add/edit/remove a personal route.
- Create a test Standard ladder (two wins, 8,000 BR). Annotate 4,000 + 4,000 + 0 BR, log a cause on fight 3, save and confirm calculator BR is unchanged. Reject a mismatched total. Edit the ladder and verify old annotations are excluded until reviewed.
- Add suggested watches; confirm unknown dates remain unknown. Add a dated test event with source, verify calendar placement and filter. Edit/remove it.
- Set a goal, check a manual milestone, and verify progress updates when inventory is confirmed. Check Metal limits and duplicate goal prevention.
- Generate a strategy using a matching current-build timed log and minimum sample 1. Verify ranking, BR/h, loss cause, goals and resource signals; use a changed build to confirm stale history is excluded.
- Reload and confirm saved records remain. Export JSON, restore to a separate test browser profile, and confirm new records are preserved. Test that malformed intelligence data and restores during an active/paused timer are rejected. Disconnect after installation and reload to confirm offline operation.

Validation performed in the development environment: Node syntax checks, all engine test suites, and static HTML/navigation/PWA asset checks. Interactive Chromium navigation was blocked by the environment's URL policy, so browser/device and service-worker installation acceptance checks remain outstanding.

## PWA V13.7.1 — Intelligence Studio mobile layout patch

Scoped responsive form styles across all five Intelligence Studio panels, including generated fight fields, larger dark-theme controls, single-column layouts in narrow content areas, full-width mobile actions, responsive chart/KPI layouts, keyboard-focusable scrollable tables and calendar. Updated release and service-worker cache version. Storage keys, schemas and gameplay algorithms remain unchanged. Upload only changed files or the full source; do not clear site data.

## PWA V13.7.2 — Intelligence Studio draft cancellation

Route, event and goal editors now provide separate Clear form and Cancel / back to tools actions. Both discard only the current unsaved draft, reset editing state and preserve saved records; Cancel opens the Intelligence Studio tool directory without form validation or submission. Cache and asset versions updated; storage keys and schemas unchanged.

## V13.8.0 — Live Battle Intelligence
Optional live recording in Battle Timer. Start with live recording enabled; record fight rewards and evidence, tap win or defeat, and review the confirmed ladder total and optional completion bonus. Pauses are excluded; durations measure time between taps (including transitions). Completed rows persist in the dashboard timer draft. Saving writes one ladder and its annotations together, without changing calculator BR. The legacy timer and annotation editor remain. Use the original app storage key and export a backup before updating. V13.7.2 is the baseline; V13.7.3 was not applied.

## V13.8.1 — Compact Live Battle Intelligence

Upgrade directly from V13.8.0 (V13.7.3 is not required). Start a ladder with live recording enabled; new sessions default to manual fight timing. Tap **Start fight** at combat start, **Stop fight** at combat end, then optionally enter earned BR and tap Victory / next or Defeat / finish. Resume fight continues the held duration; Reset fight resets only the current fight clock. Timing options offer manual or automatic next-fight start and an explicit whole-seconds correction while the clock is stopped. The parent ladder pause freezes both clocks; the independent fight clock excludes time spent stopped, while the ladder clock still includes transitions. Neither clock detects in-game events. Older live drafts without independent timing retain their interval-based timing until a new timing control is used.

Opponent details are collapsed by default and can be added during play or after saving via the historical Fight-by-fight editor. Undo last fight reopens the most recent recorded result, restores its duration and evidence to the form, and requires confirmation before clearing the current unsaved details. Undoing a terminal result pauses the ladder; resume the ladder when needed. Completed fight rows and timing controls persist locally; text currently being typed and final reward inputs are not persisted until recording/saving. The final save still writes one ladder plus annotations atomically to the existing storage key and does not change calculator BR. Manual and automatic timing, old draft compatibility, corrections and undo are covered by Node regression tests. Export a backup before updating; verify installed-PWA behaviour on device.
