# Handoff notes

## How the site is built (important)
- `site/index.html` (~1.5 MB) is a **minified Vite + React bundle** with CSS and small scripts layered on top as later `<style>` / `<script>` blocks. The readable source for the latest version does not exist as a project. Edits so far were made directly on this file.
- Because of that, hand-editing is fragile. Pick one:
  1. **Keep patching `index.html`** (small copy or CSS tweaks are fine; search for the exact string).
  2. **Rebuild properly in React** using `legacy-vite-source/` as a base and the live page as the visual spec. Best long-term; a day or two with Claude Code or Cursor.
- `proto.html` + `support.js` + `proto-hero.jpg` are the Price Drop Protection prototype shown inside the card (loaded in an iframe).
- Video files are `pdp-results-v2` and `pdp-trips-v3` (mp4 + jpg poster).

## External dependencies
- Google Fonts (Newsreader, Outfit). No other network calls.
- The "Say hello" chat widget used Claude's artifact runtime (`claude.use`) for AI replies. **Outside Claude it falls back to a scripted version** (no AI). Leads are only saved to browser `localStorage` until you set a real endpoint. Add before the widget script: `window.HN_CONFIG = { live: true, leadEndpoint: "https://your-endpoint" }`. I haven't tested this outside Claude.

## Open items (not done yet)
- Expedia logotype.
- Real Resume and LinkedIn URLs (were in the old `config.js`).
- "Say hello" backend (see above).
- Years for the Handoff and One Key timeline steps.
- Price Drop Protection reflection text.
- Concept frames for Decisions.
- Whether the internal codename can be named in case studies.
- Position of the "dream" card; series navigation between case studies; real source links.
- Real phone-screen images/videos for the Onboarding and Membership cards (currently black placeholders).
- Footer is left-aligned.
- "Ever wonder what's next?" block was removed from the hero and still needs a home at the start of Play.
- Play tab content.
- Pending taste calls from review threads (glass on Membership/Price Drop cards, heading size for "Create real value", whether case-study titles go to weight 400).

## Content facts to double-check before publishing
- One Key metrics: 50.9M members active in the past 12 months; Silver+ +28% YoY; Blue→Silver+ +164% YoY (first year). Today's figures may differ.
- The hero reads "Product designer for B2C loyalty & retention" with "Turning complex multi-brand ecosystems into shipped products that bring travelers back."

## Before making the repo public
Check that nothing in the case studies or prototype reveals confidential Expedia material you're not cleared to share. Consider starting the repo as private.

## Suggested first commit
```bash
cd jeff-brucia-portfolio
git init -b main
git add .
git commit -m "Initial portfolio site, design tokens and handoff notes"
gh repo create jeff-brucia-portfolio --private --source=. --push
```
