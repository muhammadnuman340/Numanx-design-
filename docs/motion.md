# NumanX Motion Guide

How NumanX pages move, for restaurants and clinics. Based on the *Master Web Animation Handbook: Restaurants & Clinics* ([PDF](reference/master-web-animation-handbook.pdf)), set in NumanX colours.

**Core rule:** motion serves orientation, feedback and atmosphere. It never stands between a guest and the menu, or a patient and the booking button. Animate only `transform` and `opacity` (plus `clip-path` and grid rows where noted), and always honour `prefers-reduced-motion`.

## Setup

```html
<html class="no-js">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/numanx.css">
<link rel="stylesheet" href="css/motion.css">
<script src="js/motion.js" defer></script>
```

The `no-js` class keeps content visible if the script fails to load.

## Timing tokens

| Token | Value | Use |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | Default easing for everything |
| `--t-press` | 180ms | Button hover and press |
| `--t-ui` | 280ms | Accordions, tabs, cards |
| `--t-reveal` | 550ms | Scroll reveals |
| `--t-mask` | 800ms | Masked image reveals |
| `--stagger` | 70ms | Gap between staggered items (capped at 6 items) |

## Patterns

| Class | What it does | Use for | Guardrail |
| --- | --- | --- | --- |
| `.btn` (automatic) | Lifts 2px on hover, presses to 0.98 on click | Every button | Hover only on mouse devices |
| `.magnetic` | Drifts up to 6px toward the cursor | The one main CTA: "Reserve a table", "Book appointment" | Mouse only, never on phones |
| `.reveal` | Fades in and rises 16px when scrolled into view | Menu sections, doctor cards, treatment lists | Runs once; staggers 70ms |
| `.mask` | Frame opens while the photo settles from 1.08 to 1 | Signature dish, dining room, clinic results | 2–3 photos per page, max |
| `.kinetic` | Headline lines rise from behind a mask | Hero headline for upscale venues and cosmetic studios | Text stays in the HTML; never for medical clinics |
| `.acc-item` | Opens to any height | Allergens, FAQs, preparation steps | 280ms with rotating + sign |
| `.tabs` | Sliding yellow underline, 200ms panel fade | Dinner / Drinks / Dessert | Prices never animate |
| `.ba-scrub` | Drag handle between two images | Skin, dental, renovation results | Keyboard arrows supported |
| `.lift` + `.zoom` | Card rises 4px, image zooms 1.03× | Treatment and dish cards | Mouse only |
| `.sweep` | Underline grows on hover | Footer and nav links | – |
| `.kenburns` | Slow 1 → 1.05 zoom over 8s | Restaurant hero photo | Buttons stay clickable from the start |
| `.parallax` in `.parallax-wrap` | Photo drifts at 0.85× scroll speed | Restaurant hero, story breaks | Max 40px; off on touch screens |
| `.quickbar` | Booking bar overlapping the bottom of the hero | Date / time / guests, or clinic day / doctor | Static: usable from the first paint |
| `.path-steps` | Curved line draws through numbered steps | First-visit roadmap, tasting journey | Vertical line on phones; runs once |
| `.band.dark` | Dark band between light ones | The signature dish or main service | One per page |
| `.fan` | Tilted cards straighten and spread on hover | Specials deck, treatment lookbook | Mouse and wide screens; plain grid on phones |
| `.float` (+ `.tilt`) | Slow 6px bob | Review and registration badges | Decoration only; never prices, phones, timings |
| `.bars` / `.donut` | Bars grow, ring fills | Wait times, satisfaction, success rates | Numbers stay static; give the chart an `aria-label` |
| `dialog.drawer` | Panel slides in from the right | Booking form | Native dialog: Esc and outside tap close it, focus stays inside |

Live demo: open `motion.html`.

### Markup for the newer patterns

```html
<!-- Parallax hero + booking bar -->
<section class="parallax-wrap"><img class="parallax" src="hero.jpg" alt=""> …headline…</section>
<form class="quickbar">…labels, inputs, <button class="btn wa">…</form>

<!-- Path-draw steps (4 steps) -->
<div class="path-steps">
  <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
    <path class="draw" pathLength="1" d="M125,60 C250,0 250,0 375,60 S500,120 625,60 S750,0 875,60"/>
  </svg>
  <ol><li><h3>…</h3><p>…</p></li> …4 items…</ol>
</div>

<!-- Charts: --v is a percentage -->
<div class="bars" role="img" aria-label="…"><div><div class="track"><span class="b" style="--v:80"></span></div>Mon</div>…</div>
<div class="donut" style="--v:92" role="img" aria-label="92% …">
  <svg viewBox="0 0 42 42" aria-hidden="true"><circle class="track" cx="21" cy="21" r="15.9" pathLength="100"/><circle class="val" cx="21" cy="21" r="15.9" pathLength="100"/></svg>
  <b aria-hidden="true">92%</b>
</div>

<!-- Drawer -->
<button class="btn wa" data-drawer="book">Book appointment</button>
<dialog class="drawer" id="book" aria-labelledby="book-title">… <button class="drawer-close" data-close aria-label="Close">✕</button> …</dialog>
```

## Page blueprints

### Restaurants

| Section | Motion |
| --- | --- |
| Hero | `.kenburns` photo or `.kinetic` headline. "Reserve" and "Menu" clickable immediately |
| Menu | `.tabs`. No scroll effects on prices |
| Story | `.mask` photo + `.reveal` copy. No horizontal scroll-jacking on mobile |
| Booking | WhatsApp button, clear focus rings, instant confirmation |
| Footer | Static, `.sweep` links only |

### Clinics

| Section | Cosmetic studios (skin, dental, med-spa) | Medical clinics (GP, children, bones) |
| --- | --- | --- |
| Hero | Soft fade, `.mask` portrait | **Static.** Name, phone, timings, "Book appointment" visible at once |
| Services | `.lift` cards with `.zoom` | Plain list, search, `.acc-item` for symptoms and prep |
| Proof | `.ba-scrub`, fading testimonials | Static PMDC registration, degrees, reviews. No carousels |
| Doctors | `.reveal` portraits | Filter by specialty, language, timings |
| Booking | Step-by-step form with progress bar | High-contrast fields, 150ms inline validation, WCAG AA |

## Pricing tiers

| Tier | For | Includes | Pitch |
| --- | --- | --- | --- |
| **1. Essential** | Dhabas, cafés, fast food, GP clinics, labs | Button states, accordions, form focus, tab fades | "Fast, trustworthy, easy to book on any phone." |
| **2. Brand-led** | Upscale restaurants, hotels, dental, skin and hair clinics | Tier 1 + scroll reveals, masked images, before/after, booking drawer | "Your website looks as good as your place does." |
| **3. Signature** | Flagship restaurants, hotel groups, big aesthetic clinics | Tier 2 + kinetic headlines, parallax, page transitions, custom SVG | "A website people talk about and book from." |

For medical clinics, sell Tier 1 and a little Tier 2 as clarity and accessibility. For restaurants and cosmetic studios, sell Tier 2 and 3 as atmosphere and more bookings.

## Reference gallery

Handbook section 05 lists 14 sites as visual anchors for client calls. This is what each one means for NumanX work.

| Reference | Idea to take | NumanX class | Tier |
| --- | --- | --- | --- |
| Artisan Chocolate Lab | Line drawing through numbered craft steps | `.path-steps` | 2 |
| Specialty Coffee Roastery | Light and dark bands, icon trust strip | `.band.dark` + `.trust` | 1–2 |
| Roamora | Booking bar overlapping the hero | `.quickbar` | 1–2 |
| SEO Results / Mobile grid | Tilted floating proof cards | `.float` + `.tilt` | 2 |
| Human Expression | Fanned cards that straighten on hover | `.fan` | 2 |
| 10 Chart Animations | Bar grow, donut fill | `.bars`, `.donut` | 1–2 |
| Dreams | Dish hero with Menu + Book buttons, hours switcher | Build from `.tabs` + `.btn`; orbiting ingredients not built | 2 |
| Archistry | Floating pill navbar, calm fade-in | Not built: glass effect clashes with the signboard look | 2 |
| Flash | Phone mockup over split text, bobbing badges | `.float` on badges; mockup is per project | 2 |
| YŪGEN | Drifting particles (steam, petals) over the hero | Not built | 2–3 |
| BBC Earth | Subject cut out in front of huge type, 3-layer parallax | Not built: needs a cut-out photo per client | 3 |
| MODUS | Building roofline crossing huge type | Not built: same, per project | 3 |
| Unfold Developments | Map pins, paper-fold transitions | Not built | 3 |

Tier 3 pieces are custom per client. Quote them separately; don't add them to the shared layer.

For new restaurant and hotel ideas, browse the [Awwwards Hotel & Restaurant gallery](https://www.awwwards.com/websites/hotel-restaurant/). Add anything worth keeping to the table above in the same way: the idea, the NumanX class that does it (or "Not built"), and its tier. Take the idea, never the site's colours or fonts.

## Checklist before delivery

- [ ] Main button and phone number visible and clickable within the first second
- [ ] Turn on "Reduce motion" in phone settings: everything shows, nothing moves
- [ ] Test on a mid-range Android phone: scrolling stays smooth
- [ ] Every interactive piece works with Tab and arrow keys
- [ ] No animation on prices, phone numbers or timings
- [ ] Booking bar and drawer work with the keyboard; Esc closes the drawer
- [ ] No sideways scroll on a 360px-wide phone
