# NumanX Themes

The signboard look stays the default. Three themes swap tokens only, so every component and motion pattern works in all of them. Put one on the root element:

```html
<html data-theme="clinic">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/themes.css">
```

| Theme | For | Accent | Ground | Display font | Feel |
| --- | --- | --- | --- | --- | --- |
| *(none)* Signboard | NumanX itself, dhabas, shops | Yellow `#ffc414` | White | Archivo 900 | Loud, local, offer painted large |
| `luxe` | Fine dining, hotels, aesthetic studios | Gold `#c9a24a` | Night `#12100d` | Playfair Display 700 | Calm, warm, sharp corners |
| `clinic` | GP, children's, dental, labs | Teal `#0b7a84` | White | Inter 800 | Trustworthy, soft corners, no shouting |
| `cafe` | Cafés, bakeries, modern dhabas | Tangerine `#f2662f` | Warm paper `#fffaf3` | Fraunces 800 | Friendly, round buttons, ink offset shadow |

## Fonts to load

```html
<!-- luxe -->  family=Playfair+Display:wght@700
<!-- clinic --> family=Inter:wght@400;500;600;700;800
<!-- cafe -->  family=Fraunces:opsz,wght,SOFT,WONK@9..144,800,100,1
```

## Contrast (WCAG)

| Pair | Signboard | Luxe | Clinic | Café |
| --- | --- | --- | --- | --- |
| Text on ground | 18.9 | 16.3 | 16.9 | 15.9 |
| Muted on ground | 6.7 | 8.3 | 6.9 | 6.5 |
| Text on accent | 11.8 | 7.9 | 5.1 | 5.9 |
| Accent as text | 1.6, never | 7.9 | 5.1 | 3.0, large text only |

Yellow is never a text colour on white. Where a pattern colours a word (rotating word), Signboard and Café put it on a yellow/tangerine pill instead.

## v1.1 brand refinements (all additive)

- `--signD` deeper yellow for borders and hover on yellow
- `--surface`, `--deep`, `--onDeep` so forms, booking bars and dark bands follow themes
- `.poster` class and `--fs-poster` for one signboard-size line per page
- `.btn.ink` black button for non-WhatsApp actions (WhatsApp green stays the booking action)
- Spacing scale `--s-1` to `--s-8`
- Yellow text selection, tabular numbers on prices
- Text on yellow uses `--signInk` everywhere instead of hard-coded black
- WhatsApp green darkened to `#157a3f` (hover `#106233`): white button labels were 3.0:1 on `#1faa59`, now 5.4:1. Matches the NumanX design system's `whatsapp-strong`
