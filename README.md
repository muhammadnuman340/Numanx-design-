# NumanX Design

The design system behind NumanX Studio pages: colours, type, and ready-made components, taken from the [NumanX Websites](https://github.com/muhammadnuman340/Numanx-web) sales page.

**Idea:** a bright bazaar signboard. Yellow board, black lettering, the offer painted large.
**Voice:** a confident local shop offer, plain words, no hype.
**Colour rule:** signboard yellow ground, black ink, WhatsApp green only on the action.

## Files

| File | What it is |
| --- | --- |
| `tokens/tokens.json` | All tokens (colour, font, size, radius, shadow, layout) as data |
| `css/tokens.css` | The same tokens as CSS custom properties |
| `css/numanx.css` | Base styles and components |
| `index.html` | Live showcase of every token and component |
| `css/motion.css` + `js/motion.js` | Motion layer: reveals, masked images, tabs, accordion, before/after, magnetic CTA, parallax, booking bar, path-draw steps, card fan, floating badges, chart motion, booking drawer |
| `motion.html` | Live demo of every motion pattern |
| `css/themes.css` | Luxe, Clinic and Café themes (`<html data-theme="…">`) |
| `css/motion-ultra.css` + `js/motion-ultra.js` | Opt-in Ultra pack: 21 text, colour, layout and signature patterns, tagged by tier |
| `css/page-transitions.css` | Tier 3 page-to-page transitions |
| `ultra.html` | Live demo of the Ultra pack with a theme switcher |
| `docs/motion-ultra.md`, `docs/themes.md` | Ultra pack and theme guides |
| `css/sections.css` + `js/sections.js` | Page sections for the 8 site slots: navs, heroes, price board, filter chips, quote, masonry + lightbox, stepper, day/time picker, scroll fill |
| `builder.html` + `js/builder.js` | Builds any of the 49 site recipes: `builder.html#r12` |
| `js/recipes.js`, `docs/recipes.md`, `tools/make_recipes.py` | The 49 recipes, each ≥60% different from every other, and the script that picks them |
| `docs/sections.md` | The 8-slot system and every new section |
| `docs/motion.md` | Motion guide: timings, page blueprints for restaurants and clinics, pricing tiers, reference gallery |
| `docs/reference/master-web-animation-handbook.pdf` | Source handbook the motion layer is based on |
| `docs/quality-check.md` | The check to run on every page before a client sees it: what to fix, what to ignore |

## Use it

```html
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Inter:wght@400;500;600&family=Noto+Nastaliq+Urdu:wght@600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/numanx.css">
```

## Colours

| Token | Hex | Use |
| --- | --- | --- |
| `--sign` | `#ffc414` | Brand ground, tags, offset shadow |
| `--ink` | `#111111` | Text, strong borders |
| `--muted` | `#5c5c5c` | Secondary text |
| `--line` | `#ececea` | Hairlines, card borders |
| `--soft` | `#fafaf8` | Alternate bands |
| `--wa` / `--waD` | `#157a3f` / `#106233` | WhatsApp action only (white label 5.4:1; was `#1faa59`, which failed contrast) |
| `--red` | `#e5372b` | Focus ring |

## Type

- **Archivo** 900 / 800 / 700 for display, headings, buttons
- **Inter** 400–600 for body text
- **Noto Nastaliq Urdu** 600 for Urdu lines

## Components

`.btn.wa`, `.btn.ghost`, `.tag`, `.pill`, `.card`, `.card.top` (yellow offset shadow), `.price`, `.steps/.step`, `.board`, `.form`, `details/summary` FAQ, `.trust`, `.brand`, `.band`, `.in`.

## Themes

Signboard is the default. `luxe`, `clinic`, `cafe`, `heritage`, `fresh` and `blush` swap tokens only; see [docs/themes.md](docs/themes.md).

## Site recipes

49 one-page site plans built from 8 slots (theme, nav, hero, menu, proof, gallery, booking, text effect). Every pair differs in at least 5 of 8 slots. See [docs/sections.md](docs/sections.md), [docs/recipes.md](docs/recipes.md), and open `builder.html`.

## Motion

See [docs/motion.md](docs/motion.md) and open `motion.html`. For Tier 2–3 sites, add the Ultra pack: [docs/motion-ultra.md](docs/motion-ultra.md), demo in `ultra.html`. Motion never delays the menu or the booking button, and switches off for people who turn on reduced motion.

## Preview

Open `index.html` in a browser. No build step. Deploys as-is to Cloudflare Pages (output directory `/`).
