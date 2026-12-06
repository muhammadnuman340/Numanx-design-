# NumanX sections and the 8-slot site system

Every client site is built from **8 slots**. Pick one option per slot and you have a complete one-page site. `docs/recipes.md` lists 49 ready-made combinations; every one differs from every other in at least 5 of the 8 slots (more than 60%).

Open `builder.html` to see any recipe built: `builder.html#r12`, or use the ‹ › switcher at the bottom left.

## The 8 slots

| Slot | Options | Count |
| --- | --- | --- |
| 1 Theme | Signboard, Luxe, Café, Heritage, Fresh, Clinic, Blush | 7 |
| 2 Navigation | Smart sticky bar, glass pill, centred logo, full-screen menu, phone action bar | 5 |
| 3 Hero | Slow-zoom photo, kinetic headline, booking-bar hero, orbit + steam, cut-out word, poster letters, static split, photo mosaic | 8 |
| 4 Menu / services | Tabs, accordion, hover cards, price board, filter chips | 5 |
| 5 Proof | Bento + count-up, review strip, big quote + stats, before/after, stacking packages, path-draw steps | 6 |
| 6 Gallery | Snap row, pinned gallery, split sticky, card fan, masonry + lightbox, masked pair | 6 |
| 7 Booking | Drawer, booking bar, WhatsApp form, step-by-step, day + time picker | 5 |
| 8 Text effect | Highlighter, rotating word, outline fill, letter reveal, kinetic lines, scroll fill | 6 |

7 × 5 × 8 × 5 × 6 × 6 × 5 × 6 = **1,512,000** raw combinations; the generator keeps only the ones that follow the rules and stay 60% apart.

## New in `css/sections.css` + `js/sections.js`

| Class | Tier | What it does | Notes |
| --- | --- | --- | --- |
| `.nx-nav.nav-bar` | T2 | Sticky bar that hides while scrolling down, returns on the way up | Stays put while it has keyboard focus |
| `.nx-nav.nav-pill` + `.nav-pill-space` | T2 | Floating glass pill | Add the spacer after it |
| `.nx-nav.nav-center` | T1 | Logo in the middle, links either side | Collapses to logo + menu button on phones |
| `.nav-burger[data-menu]` | T2 | Opens a `dialog.menu-overlay` (Ultra pack) | Shown on phones for every nav |
| `.action-bar` | T1 | Call / WhatsApp / Directions pinned to the bottom of phones | Use real `tel:`, `wa.me` and maps links |
| `.hero-split` (`.facts`) | T1 | Static two-column hero with hours, area, booking | Default for medical clinics |
| `.hero-mosaic` (`.mosaic`) | T2 | Headline beside a four-tile photo collage | Tiles use `.reveal` |
| `.hero-photo` | T2 | Full-bleed photo hero with a dark fade for white text | Pair with `.kenburns` |
| `.menu-board` (`.mb-item`, `.mb-row`, `.p`) | T1 | Price list with dotted leaders | Prices never animate |
| `.chips[data-filter]` + `.filter-grid` | T2 | Chips filter cards by `data-cat` | `aria-pressed` on chips |
| `.s-card` | T1 | Shared card for menus, services, galleries | |
| `.quote-hero` + `.stats` | T2 | One big quote and a stats strip | Use `.count` for count-up |
| `.masonry` > `button.m-tile` | T2 | Masonry gallery; tap opens a lightbox with ← → and Esc | Put an `<img>` inside each tile |
| `form.stepper` (`.st-step`, `.st-progress`) | T2 | Three-step booking with progress bar; ends with a WhatsApp link | `data-wa="923001234567"` on the form |
| `.slots` (`[data-days]`, `[data-times]`, `[data-book]`) | T2 | Day + time chips that build a WhatsApp booking message | `data-closed="Fri"` greys out closed days |
| `.scroll-words` | T2 | Paragraph lights up word by word as it scrolls past | Full text kept in `aria-label` |
| `.g2` | T1 | Two-column helper that stacks on phones | |

Everything respects `prefers-reduced-motion`, keeps 44px touch targets and visible focus, and has been checked at 390px and 1280px.

## Load order

```html
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/themes.css">
<link rel="stylesheet" href="css/numanx.css">
<link rel="stylesheet" href="css/motion.css">
<link rel="stylesheet" href="css/motion-ultra.css">   <!-- only if the recipe uses Ultra pieces -->
<link rel="stylesheet" href="css/sections.css">
<script src="js/motion.js" defer></script>
<script src="js/motion-ultra.js" defer></script>
<script src="js/sections.js" defer></script>
```

## Building a real client site from a recipe

1. Open `builder.html#rN` and pick the recipe that fits the client.
2. Copy the generated page from the browser (DevTools → Elements → `#site`) or rebuild the same sections by hand.
3. Replace the sample name, menu, prices, reviews and gradients with the client's real content and photos. Never ship the sample reviews or numbers.
4. Put the client's WhatsApp number in `data-wa`, and real `tel:` and maps links in the action bar.
5. Add the client's colour as a theme if none of the seven fit: copy a theme block in `css/themes.css` and swap the tokens.
