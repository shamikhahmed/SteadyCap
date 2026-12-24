## [2.8.3] — 2026-12-24

- Saving the app for offline use now survives a weak connection: each file gets three tries. One dropped request used to cancel it until the next visit.

## [2.8.2] — 2026-12-24 · One object per app

- New presentation with the app's own object and real screens.

## [2.8.1] — 2026-12-24 · One object per app

- Journal history shows how each day felt. It used to print "undefined".
- Your day changes at your own midnight. Entries and medicines logged after midnight went to the day before in some countries.
- Skipping a medicine no longer reads "Done". It says "Cleared for today".
- One line-drawn icon set replaces emoji on every screen.
- Headings, cards and rows on Today share one edge.

## [2.8.0] — 2026-12-24 · One object per app

- Safety: a clear note now says not to stop alcohol, sedatives or opioids suddenly without medical advice, before a stop date is set, in the first ten days, and at the start of the timeline.
- Health wording checked against NHS, CDC, WHO and published studies. Claims without support are gone: "brain rewires by 90 days", dopamine stages, detox and hair bars, invented vaping recovery.
- Body bars say they are based only on time and do not measure the body.
- Fixed the service worker address, which still asked for the previous version.
- New splash and welcome screens built around a wood and brass spirit level, modelled and rendered for this app in Blender.
- The Today screen opens with the level beside your greeting.
- Checked at phone, short phone, tablet and computer sizes, in light and dark.

## [Unreleased] — 2026-12-24

- The SOS screen and Learn had their headings against the screen edge. A margin was written in a way browsers ignore.
- The words in the daily note have room inside their box.

## Motion craft — 2026-11-26

- Motion contract: re-synced `capricorn-core.css` + `capricorn-motion.js` from `capricorn-tooling/shared/design-system` (tokens `--cap-dur-*`, splash, view transitions). App shells keep `data-cap-app="1"` instant reveals (no marketing scrub). See `docs/MOTION.md`.

## [2.7.0] — 2026-10-25

A clearer, calmer app that feels at home on iPhone — and stays readable for everyone.

- Fresh look: soft glass tab bar, clearer Today / Recovery / You screens, and a teal accent that stays easy to read in light and dark mode
- Smoother on iPhone: the page scrolls naturally, sheets no longer jump your place, and habit chips / switches behave like real buttons
- Easier to use with VoiceOver and larger text: stronger contrast, named form fields, and keyboard-friendly knowledge articles
- SOS and crisis help are unchanged and still one tap away from the centre tab
- Version shown on the You screen; offline install still works after updates

### Under the hood

- HIG design tokens + legacy CSS in `@layer legacy`; floating tab bar; sidebar from 700px; no grid overlay / WebGL shell
- Document scroll + `ScrollLock` sheet pin/restore; SW no auto `skipWaiting`/`clients.claim`; cache `steadycap-v70` / `sw.js?v=70`
- A11y: contrast tokens, select names, unnested article controls, Esc closes sheets; Playwright axe smoke on core screens
- G-8: `VERSION.json` · `package.json` · `window.APP_VERSION` · SW cache aligned at **2.7.0**
- Release gate: `qa/release/run-checks.sh` + `qa/release/live-smoke.mjs`

## [2.6.6] — 2026-10-21

- HIG v7: iOS tokens / native feel; Dynamic Type & hit targets where applicable
- Real-people stories live on hub (`/apps/<slug>/` + `/stories/`)
- Pitch/presentation/README synced to 2.6.6

## 2.6.4 — 2026-10-16
- V5 §3b: keep `notifications.js` + `journal.js` on cold path (Due now / Daily check-in); idle-load other secondary modules
- SW `steadycap-v64`

## 2.6.3 — 2026-10-16
- V5 §3b: restore blocking CSS (async sheets caused CLS); idle-load secondary data/engines/screens; reserve splash/screen min-heights
- SW `steadycap-v63`

## 2.6.2 — 2026-10-16
- V5 §3 Performance: async-load capricorn-core/identity CSS; defer dopamine/finance/trigger engines
- SW `steadycap-v62`

## 2.6.1 — 2026-10-16

V5-4 cascade restore (specificity, no `!important`): `@media (min-width:769px) and (hover:hover) and (pointer:fine)` `.screen` / `#screen-onboarding` `padding-bottom: 24px` (was 0 on onboarding).

## 2.6.0 — 2026-10-14
- Perfection Loop v3 Phase I (next minor). STD-V3-1..4 Auditor ✅ VERIFIED.
- Mood chip labels `max(11px, 0.75rem)` + 44px targets; Open journal `btn-open-journal` ≥48px.
- Demo-seed + skip-reseed + splash 220ms from wip (MODULE_CHAIN deferred — SOS stays eager); G-9 fonts; light teal AA; G-3 og title; insights.js apostrophe fix; G-10 local-lock + G-6 fixture.
- G-8: VERSION **2.6.0** / SW `steadycap-v60` / register `?v=60` / CHANGELOG aligned. SOS content unchanged.

## 2.5.6 — 2026-10-14
- Perfection v3 (STD-V3-1/2): mood chip labels `max(11px, 0.75rem)` + 44px mood targets; Open journal `btn-open-journal` ≥48px.
- STD-V3-3: port `demo-seed.js` + skip-reseed + splash timing from `wip/steadycap-2026-09` (MODULE_CHAIN deferred — SOS must stay eager); keep self-hosted fonts (G-9); light-theme teal AA; G-3 og title no longer says "OS"; fix insights.js apostrophe pageerror.
- STD-V3-4: confirm G-10 `js/vendor/local-lock.js` ≡ shared; app-lock Playwright fixture.
- G-8: VERSION / SW `steadycap-v56` / register `?v=56` / CHANGELOG aligned.

## 2.5.5 — 2026-09-23
- Navigation.go: screen renderers cannot throw (gallery recovery).
- SW `steadycap-v55`.

## 2.5.4 — 2026-09-15
- Tier 1 kill-list: `js/brand/colors.js` (SCBrand), pro modal CSS, dialogs comment (no native-dialog false positive).
- SW `steadycap-v54`.

## 2.5.3 — 2026-09-15
- C-16: Self-host Source Sans 3 + IBM Plex Mono (Inter on pitch); remove Google Fonts + CSP font CDN entries.
- C-20: Set `window.__APP_READY__` after splash dismiss.
- SW `steadycap-v53`.

## [2.5.2] — 2026-09-15

- C-17 / P-STDY-1: remove streak language from product UI — `{habit}: {duration} so far`, "shortest stretch so far"; onboarding "Recovery is a system, not a count." (`steadycap-v52`)

## [2.5.1] — 2026-09-15

- Precache app-lock + dialogs in service worker (`steadycap-v51`)

## [2.5.0] — 2026-09-15

- STDY-P1: Today = demo banner → Due now (Taken/Skip) → check-in → journal; SOS tab only; no streak counters; CapConfirm dialogs; §4.2 disclaimers; optional app lock (G-10); SVG mood icons; solid tab bar; type floor; remove premium-nav from shell
- SW `steadycap-v50`

## [2.4.3] — 2026-07-20
- Today remint: ER triage tray — pill slots, 3-col desktop (schedule / check-in / forecast+habits), no streak-guilt copy. SW `steadycap-v49`.

## [2.4.2] — 2026-07-20

### Identity remint — ER triage tray
- Splash: clipboard tray + pill slots + teal pulse (not chart/passport)
- Tokens: hospital teal accent (`#00A8B5` light / `#00D4E6` dark); SOS red `#D62246` unchanged takeover
- Fonts: Source Sans 3 + IBM Plex Mono for doses; SW `steadycap-v48`

## [2.4.1] — 2026-07-20

### Polish
- Dashboard SOS / empty states / onboarding: text labels over emoji dominance; SW `steadycap-v47`

## [2.4.0] — 2026-07-20

### Beauty — clinical chart / medical tray
- Splash: chart clipboard open beat (light + dark)
- Dual theme tokens (paper chart light / calm tray dark); You → Appearance toggle
- Desaturated neon semantics; SOS breath ring opacity pulse (no glow bloom)
- Tray card chrome + subtle chart grid; SW `steadycap-v46`

## [2.3.3] — 2026-07-19

### QA
- Capricorn QR precached in SW; Playwright 9 passed
- SW `steadycap-v45`

## [2.3.2] — 2026-07-19

### Pitch
- Premium Capricorn QR (`assets/qr-steadycap.png`) — H ECC, Capricorn Systems center mark, gold quiet frame on CTA

### Ops
- SW `steadycap-v44`

# Changelog — SteadyCap

## 2.3.1 (2026-07-19)
- Cap Family Mega-Wave: Capricorn OS brand lock — wired favicon, apple-touch-icon-180, and separate any/maskable PWA icons in `manifest.json` + `index.html`.
- Apple polish: theme-color aligned to shell background; emoji tiles use Apple Color Emoji stack; safe-area insets unchanged (already solid).
- SW cache bump (`steadycap-v43`); SW register query `?v=43`.
- FEATURES.md (S/W/L/R) at root; gallery + SOS e2e remain release gates.

## 2.3.0 (2026-07-11)
- Cap Standard rollout: 14-shot screen gallery (7 screens x mobile/desktop, `npm run gallery`) + browsable `screen-gallery.html`.
- SOS flow e2e (safety-critical): walks all five phases + Skip-all exit, zero page errors.
- CI: SteadyCap CI workflow runs full Playwright suite on every push; viewport-helpers vendored into tests/.
- `verify` / `gallery` / `gallery:view` npm scripts per Cap Standard contract.
- SW cache steadycap-v42.


## 2.1.1 (2026-06-15)
- Restore pre–Capricorn identity home-screen icons (192/512/1024); service worker cache bump.

## 2.1.0 (2026-06-15)
- Daily check-in on Today tab with mood + streak (journal merged into dashboard).
- Journal tab removed from nav; full history via Today → History.
- Legacy `dos_*` storage keys migrate to `steadycap_*` on first load.

## 2.0.3 (2026-06-12)
- Phase P4: Playwright test for linked recovery insight on dashboard in demo mode; service worker cache bump.

## 2.0.0 (2026-06-10)
- Portfolio CTO pass: PWA icons (192/512 maskable), service worker cache bump (`discipline-v6`)
- Truth sprint: docs aligned with shipped features
- Journal trigger chips + TriggerEngine forecast
