# NumanX Motion Guide

How NumanX pages move, for restaurants and clinics. Based on the *Master Web Animation Handbook: Restaurants & Clinics*, set in NumanX colours.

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

Live demo: open `motion.html`.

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

## Checklist before delivery

- [ ] Main button and phone number visible and clickable within the first second
- [ ] Turn on "Reduce motion" in phone settings: everything shows, nothing moves
- [ ] Test on a mid-range Android phone: scrolling stays smooth
- [ ] Every interactive piece works with Tab and arrow keys
- [ ] No animation on prices, phone numbers or timings
