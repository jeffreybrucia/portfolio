# Portfolio design system

> **Two versions exist in this repo — decide which is the source of truth.**
> - **Live site (this file + `tokens.css`):** Newsreader headings + **Outfit** body, warm-neutral light / navy dark, values extracted from `site/index.html`.
> - **React component library (`react-components/` + `REACT-DESIGN-SYSTEM.md`):** the earlier system from the first Vite build: Newsreader + **Geist**, warm neutral `#FAF9F6`, typed components (Text, Button, Nav, ProjectCard, Media…). Not used by the live page.
> Both use Newsreader for headings; the sans differs (Outfit vs Geist).

Source of truth for values is `tokens.css` (extracted from the live site). This file explains how they're used.

## Type
- **Headings:** Newsreader (weights 400 and 500). **Body and UI:** Outfit (400 and 500).
- Display heading `--t-display: clamp(40px, 25.14px + 3.81vw, 80px)`, so 40px on phones and 80px at 1200+.
- Section heading `--t-heading: clamp(28px, 20.57px + 1.905vw, 48px)`. Sub heading `--t-sub: clamp(22px, 19.03px + .762vw, 30px)`.
- Lead text `--lead: 24px`. Body `--body: 16px`.
- Display headings: line-height 1.02, letter-spacing -0.03em, `text-wrap: balance`.
- On phones (<768px) the "Create real value" heading and the case-study card titles are 32px.

## Layout
- Breakpoints: small <768, medium 768–1199, large ≥1200. Max canvas 1440px.
- Side margins `--margin`: 32px / 72px / 120px. Gutter 16 / 20 / 24px. Columns 4 / 8 / 12.
- Section gap `--sec-gap`: 104 / 152 / 200px.
- Radius: 4, 16, 24, full. Motion easing `cubic-bezier(.16, 1, .3, 1)` at .15s / .3s / .5s.

## Color and themes
- Theme switches with `html[data-theme="light" | "dark"]`.
- **Light:** warm neutral. Canvas `#F3F3F0`, ink `#1A1A18`, surface `#FFFFFF`.
- **Dark (what ships):** deep navy. Canvas `#00050E`, surface `#040C1A`, ink `#E8EEF9`, muted `#8E9BB5`. Defined as an override block at the end of `tokens.css`; the warm dark values above it are superseded.
- No strong accent color. Accent is the ink color.
- Dark mode shows a drifting dust-particle canvas over a faint nebula image (`space-bg.jpg`).

## Components worth knowing
- **Frosted glass (belief cards):** `rgba(255,255,255,.2)` light / `rgba(22,28,44,.2)` dark, `backdrop-filter: blur(10px)`, light edge border, soft shadow. No colored glows.
- **Belief numbers:** Outfit 700, 64px (52px at 768–1023), muted, centered, above a 32px Newsreader title.
- **Floating dock:** three equal-width tabs (Frame, Work, Play) that hug the widest label; Lucide-style icons at 1.5px stroke.
- **Case-study cards:** Onboarding (heading, badge, phones, description, button; 48px under the button, 64px to the next card), Membership & Rewards, Price Drop Protection.
- **Scroll reveals:** smoothstep fade + translate in, staggered; "Selected work" also resolves from a 14px blur. Disabled under `prefers-reduced-motion`.
- **Hero intro:** heading types in word by word, subtext at ~2.8s, nav/dock/cue at ~4.6–4.8s.

## Separate neutral design system
Jeff also keeps a neutral, unbranded product design system (Plus Jakarta Sans, deep navy accent `#03033A`, 48px inputs and buttons) for prototypes. That one is **not** part of this site and isn't in this repo.
