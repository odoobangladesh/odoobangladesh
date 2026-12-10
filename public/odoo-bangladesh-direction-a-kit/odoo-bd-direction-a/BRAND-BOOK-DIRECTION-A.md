# Odoo Bangladesh Brand Book: Direction A (Bangla letter)

Version 1.0 · December 2026
Community platform for learning Odoo. Operated by Binary Quest Limited.

![Direction A logo](assets/logo/lockup-primary.svg)

Direction A uses the Bangla letter **ও**, which sounds like the "o" in Odoo, so the mark is a real letter and reads as local at a glance. It is a navy disc with a saffron inner ring.

## Package contents

| File | Use |
|---|---|
| `assets/logo/lockup-primary.svg` | Primary logo on light backgrounds |
| `assets/logo/lockup-reversed.svg` | Logo on Navy |
| `assets/logo/lockup-mono.svg` | One colour: stamps, fax, print |
| `assets/logo/mark.svg`, `mark-reversed.svg`, `mark-mono.svg` | The ও disc alone |
| `assets/logo/favicon.svg` | Browser favicon and avatar |
| `assets/tokens.css`, `tokens.json` | Colour, font and type tokens |
| `assets/tailwind.config.snippet.js` | Tailwind theme extension |

**Important:** the logo SVGs use live text for the ও letter and the wordmark. Load Hind Siliguri and Plus Jakarta Sans (see `tokens.css`) or the letter will fall back to a system font. Before any print or partner use, a designer should draw a custom ও letterform and outline the text. Check the final mark does not resemble other round badges.

## 1. Logo

| Version | Use |
|---|---|
| Primary | Navy disc, white ও, saffron inner ring, wordmark in Ink |
| Mark only | Avatar and favicon, down to 32 px with the ring, 16 px for the favicon |
| Reversed | On Navy: white disc, Navy ও, saffron ring, white wordmark (suggested) |
| One colour | Ink disc, Paper ও, no ring (suggested) |

The wordmark sets "Odoo" and "Bangladesh" in Plus Jakarta Sans Bold, same size and weight, on two lines beside the disc.

**Clear space:** half the disc diameter on every side.
**Minimum size:** full lockup 120 px wide (30 mm). Below that, use the mark alone.

**Never**
- Swap the ও for the Latin letter O or another character.
- Recolour the disc or ring outside the palette.
- Stretch, rotate or add shadows.
- Place Odoo's logo or purple (#714B67) in or beside it.
- Use the national flag or its red circle.

**Name in the logo:** the wordmark assumes Odoo's approval covers the name in the logo. If it does not, use the mark with plain text.

## 2. Colour

| Name | Hex | Role |
|---|---|---|
| Navy | `#17305C` | Primary: disc, headings, links, buttons |
| Saffron | `#F2B134` | Accent: inner ring, highlights, fills |
| Ink | `#14211D` | Body text |
| Paper | `#F4F1E8` | Page background |
| Navy tint | `#E3E8F1` | Cards and dividers (suggested, not on the canvas) |

**Contrast (approximate)**

| Pair | Ratio | OK for text |
|---|---|---|
| Navy on Paper | 11.5:1 | Yes |
| White on Navy | 13:1 | Yes |
| Saffron on Navy | 6.9:1 | Yes |
| Ink on Saffron | 8.7:1 | Yes |
| Saffron on white | 1.9:1 | No, fills and shapes only |

Balance: mostly Paper, then Navy, with Saffron as the spark.

## 3. Typography

| Script | Family | Weights | Use |
|---|---|---|---|
| Latin | Plus Jakarta Sans | 700, 500 | Bold for headlines and the wordmark, Medium for body and UI |
| Bangla | Hind Siliguri | 600, 500 | SemiBold for headlines and the ও, Medium for body |
| Bangla fallback | Noto Sans Bengali | | When Hind Siliguri is unavailable |

| Style | Size / line | Weight |
|---|---|---|
| Display | 44 / 48 | 700, tracking -0.02em |
| Heading 1 | 30 / 36 | 700, tracking -0.02em |
| Heading 2 | 22 / 28 | 700 |
| Body | 16 / 24 | 500 (Bangla 16 / 26) |
| Caption | 13 / 18 | 500 |

Bangla: line height about 1.6, never below 15 px, no letter-spacing. Use `lang="bn"` on Bangla text. Sentence case everywhere. Headings in Navy.

## 4. Icons

24 px grid, 1.75 px stroke, round caps and joins, one colour: Navy on light, white on dark. Saffron is for fills and the ring motif, not strokes.

## 5. Voice

Friendly, plain and practical, like a neighbour not a vendor. A Bangla headline can lead with ও where it fits.

- Say: "Learn Odoo with people near you."
- Not: "Leverage best-in-class ERP enablement."

## 6. Legal

Footer line: **Operated by Binary Quest Limited. Odoo is a trademark of Odoo S.A.** Binary Quest's logo appears only in the operator line and on action pages, smaller than the platform logo.

## 7. Quick start

```html
<link rel="icon" href="/assets/logo/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/tokens.css">
<a href="/"><img src="/assets/logo/lockup-primary.svg" alt="Odoo Bangladesh" width="200"></a>
```

## 8. Open items

- Draw a custom ও letterform and outline all text in the SVGs.
- Check the mark against other round badges.
- Confirm Odoo's approval for the name in the logo.
- Decide the reversed and one-colour versions, and the tint colour, which I suggested.
