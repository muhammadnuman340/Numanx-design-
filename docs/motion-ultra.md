# NumanX Ultra Motion Pack

21 extra patterns on top of the base motion layer, each tagged with the lowest pricing tier it belongs to. It's **opt-in**: Tier 1 sites never load it.

Live demo: open `ultra.html`. The theme buttons switch the whole page between Signboard, Luxe, Clinic and Café.

## Setup

```html
<html class="no-js" data-theme="luxe">          <!-- theme optional -->
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/themes.css">
<link rel="stylesheet" href="css/numanx.css">
<link rel="stylesheet" href="css/motion.css">
<link rel="stylesheet" href="css/motion-ultra.css">   <!-- Tier 2–3 only -->
<link rel="stylesheet" href="css/page-transitions.css"> <!-- Tier 3, every page -->
<script src="js/motion.js" defer></script>
<script src="js/motion-ultra.js" defer></script>
```

Everything stops for people with "reduce motion" on, and the content is all there without JavaScript.

## Patterns by tier

### Tier 1: Essential

| Class | What it does | Markup |
| --- | --- | --- |
| `.progress` | Yellow bar at the top fills as you scroll | `<div class="progress" aria-hidden="true"></div>` |

### Tier 2: Brand-led

| Class | What it does | Guardrail |
| --- | --- | --- |
| `.split` | Headline letters rise one by one | Full text kept in `aria-label`; one headline per page |
| `.mark` | Highlighter sweeps behind key words | 2–3 phrases per page |
| `.rotator[data-words="a, b, c"]` | One word in a line keeps changing | Pauses off-screen; never for prices or timings |
| `.outline` | Outline headline fills in on reveal | Large display text only |
| `.color-scroll` + `[data-bg] [data-ink]` | Page colour shifts per section | Max 3 colours; use theme tokens, e.g. `data-bg="var(--sign)"` |
| `.bento` (`.w2`, `.h2`) | Mixed-size tile grid | Collapses to 2 then 1 column |
| `.split-sticky` (`.ss-media`, `.ss-steps`) | Picture stays while steps swap it | Picture pins to top on phones |
| `.snap-row` + `.snap-ctrl[data-snap]` | Native sideways scroller with buttons and arrow keys | Safe on phones |
| `dialog.menu-overlay` + `[data-menu]` | Full-screen menu, links rise in | Esc and every link close it |
| `.marquee > .marquee-track` | Reviews or logos slide past | Pauses on hover and focus; clones hidden from screen readers |
| `.count` | Stat counts up to the number already in the HTML | Stats only, never prices |

### Tier 3: Signature

| Class | What it does | Guardrail |
| --- | --- | --- |
| `.grad-text` | Gradient sweeps across a headline | Dark bands only (contrast) |
| `.pin-x` (`.pin-sticky`, `.pin-track`) | Scroll down, cards move sideways | Desktop mouse only; phones get a native scroller |
| `canvas.particles[data-kind=steam\|petals\|dust]` | Ambient particles behind a hero | Pauses off-screen and in background tabs |
| `.orbit` (`.orbit-center`, `.orbit-ring > .orbit-item`) | Sides circle the main dish | Pauses on hover |
| `.cutout` (`.cutout-word`, `.cutout-fg`) | Huge word behind, subject in front, layers drift | Needs a cut-out photo per client |
| `.stack > .stack-card` | Cards stick and the one behind shrinks | 3–4 cards |
| `.tilt3d` | Card leans toward the pointer | Mouse only |
| `body.has-cursor` | Ring follows the mouse, grows on links | Real cursor stays visible |
| `css/page-transitions.css` | Pages slide instead of flashing | Chrome, Edge, Safari 18+; others change page normally |

## Markup snippets

```html
<h1 class="poster split">Websites that move people to book.</h1>
<p>Built for <span class="rotator" data-words="restaurants, clinics, cafés">restaurants</span></p>
<p>Coals lit at five, <mark class="mark">ready by eight</mark>.</p>

<div class="color-scroll">
  <section class="band" data-bg="var(--soft)">…</section>
  <section class="band" data-bg="var(--sign)" data-ink="var(--signInk)">…</section>
</div>

<div class="split-sticky">
  <div class="ss-media"><img src="1.jpg" alt=""><img src="2.jpg" alt=""></div>
  <div class="ss-steps"><div>…step 1…</div><div>…step 2…</div></div>
</div>

<div class="snap-ctrl" data-snap="dishes"><button data-dir="-1" aria-label="Previous">←</button><button data-dir="1" aria-label="Next">→</button></div>
<div class="snap-row" id="dishes">…cards…</div>

<button class="btn ink" data-menu="menu">Menu</button>
<dialog class="menu-overlay" id="menu" aria-label="Menu"><button data-close>Close</button><nav><a href="#menu-list">Menu</a>…</nav></dialog>

<section class="pin-x"><div class="pin-sticky"><div>…heading…<div class="pin-track">…cards…</div></div></div></section>

<section class="band dark" style="position:relative;overflow:hidden">
  <canvas class="particles" data-kind="steam" data-color="#fff" aria-hidden="true"></canvas> …
</section>

<div class="orbit"><div class="orbit-center">…dish…</div>
  <div class="orbit-ring"><div class="orbit-item"><span>Rice</span></div>…</div></div>

<div class="cutout"><p class="cutout-word" aria-hidden="true">Sajji</p><img class="cutout-fg" src="dish-cutout.png" alt="Plate of sajji"></div>
```

## Rules that don't change

- The booking button, phone number and menu are usable from the first paint. No pattern here may hide or delay them.
- Medical clinics: Tier 1 plus selected Tier 2 only (bento, snap row, split sticky, count-up). No particles, cursor, rotating words or colour scroll.
- Test on a mid-range Android phone. If scrolling stutters, drop Tier 3 pieces first.
