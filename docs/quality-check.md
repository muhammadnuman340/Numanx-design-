# Quality check before a client sees a page

Run this on every page built from NumanX Design before it goes to a client. It catches problems that are easy to miss by eye: text that is hard to read, cards with no padding, broken layout. It takes about a minute.

## 1. Run the checker

The checker is [impeccable](https://github.com/pbakaus/impeccable) (free, Apache-2.0). It needs Node, and nothing gets installed into the site itself.

```sh
npx impeccable detect path/to/site/
```

For a list you can sort or save, add `--json`:

```sh
npx impeccable detect --json path/to/site/ > check.json
```

Exit code `2` means it found something. That's normal: read the list, don't aim for zero.

## 2. Fix these every time

These are real problems for a customer on a phone in daylight:

| Flag | What it means | Usual NumanX fix |
| --- | --- | --- |
| `low-contrast` | Text below 4.5:1 (or 3:1 for big headings) | Use `--signD` instead of `--sign` for small text on a tint; on a `--deep` ground use `--onDeep` or a light accent |
| `cramped-padding` | A box's content touches its edge | Use `.card` (24px padding), not a type class like `.price`, for a box |
| `skipped-heading` | An `h2` jumps to an `h4` | Keep heading levels in order |
| `tiny-text`, `undersized-ui-text` | Text or buttons too small to read or tap | 14px minimum, 44px tap height |
| `broken-image`, `script-error` | Something didn't load | Check the path and the console |

A notice bar is the classic miss: `.alert{background:var(--deep)}` alone leaves dark text on a dark ground. Always set `color:var(--onDeep)` with it.

## 3. Ignore these, they're false alarms

- **Logo marks.** `.brand i` is a logo, and logos have no contrast rule.
- **Text over a photo hero.** The checker can't see the photo or the dark scrim in `.hero-photo`, so it compares white text with the page colour.
- **`aria-hidden` decorative words**, such as `.cutout-word`.
- **Flags at line 0.** These come from a shared stylesheet (`motion-ultra.css`, `sections.css`) and fire on every page that links it, whether the page uses the effect or not. Check the page itself before acting.

## 4. Expected flags from NumanX's own choices

The checker also has "AI look" rules. Some of them fire on decisions this design system made on purpose. They are listed here so nobody "fixes" them by accident. Change one only as a design decision for the whole system, not page by page.

| Flag | Why NumanX does it |
| --- | --- |
| `overused-font` (Inter, Fraunces) | Inter is the body font everywhere; Fraunces is the Café theme's display face |
| `hard-offset-shadow` | The yellow offset shadow is the signboard signature (`--shadow-sign`) |
| `cream-palette` | Café, Heritage and Grill are warm-paper themes by design |
| `gradient-text`, `marquee` | Opt-in Ultra pack effects for Tier 2–3; never on prices, timings or Tier 1 clinic pages |

Two of these rules are worth weighing next time a theme or section is redesigned:

- `icon-tile-stack` (an icon in a rounded square above a heading) is the most repeated flag across the demos.
- `hero-eyebrow-chip` and `kicker-above-heading` (a small label above the big headline) appear on most heroes.

## 5. Look at it on a phone

The checker reads the code, not the screen. Before sending, open the page on a real phone and check that:

- the WhatsApp or call button is visible without scrolling
- prices and opening hours are readable in daylight
- nothing scrolls sideways
- with reduced motion on, every effect stops and nothing is hidden
