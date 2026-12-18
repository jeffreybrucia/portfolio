# Jeff Brucia — portfolio

Portfolio site for Jeff Brucia, Principal Product Designer (B2C loyalty & retention).

## What's here

| Folder | What it is |
|---|---|
| `site/` | The live portfolio, ready to deploy as a static site. `index.html` plus its media (videos, posters, background, prototype). **This is the current, up-to-date version.** |
| `design-system/` | Live-site tokens (`tokens.css`, `DESIGN-SYSTEM.md`) **and** the earlier React component library (`react-components/`, `REACT-DESIGN-SYSTEM.md`). |
| `docs/` | `HANDOFF.md`: how the site is built, what's still open, how to deploy and continue. |
| `legacy-vite-source/` | The earlier readable Vite + React source. **Out of date** (see `docs/HANDOFF.md`), kept only as a starting point for a clean rebuild. |

## Run it locally

```bash
cd site
python3 -m http.server 8000
# open http://localhost:8000
```

No build step. Fonts load from Google Fonts (Newsreader, Outfit).

## Deploy (Vercel)

Import the repo, leave the framework as "Other" and set the **Root Directory** to `site` (or use the included `vercel.json`). No build command.

Read `docs/HANDOFF.md` before editing `site/index.html`. It's a built bundle, not hand-written source.
