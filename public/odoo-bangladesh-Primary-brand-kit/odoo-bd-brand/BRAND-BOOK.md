# Odoo Bangladesh Brand Book

Version 1.0 · December 2026
Community platform for learning Odoo. Operated by Binary Quest Limited.

![Primary logo](assets/logo/lockup-primary.svg)

## Package contents

| File | Use |
|---|---|
| `assets/logo/lockup-primary.svg` | Primary logo on light backgrounds |
| `assets/logo/lockup-reversed.svg` | Logo on Deep Delta Green or Ink |
| `assets/logo/lockup-mono.svg` | One colour: stamps, fax, print |
| `assets/logo/symbol.svg`, `symbol-reversed.svg`, `symbol-mono.svg` | Symbol alone |
| `assets/logo/symbol-badge.svg` | Social avatar, app icon |
| `assets/logo/favicon.svg` | Browser favicon |
| `assets/tokens.css` | CSS variables, fonts, base styles |
| `assets/tokens.json` | Same tokens for design tools and code |
| `assets/tailwind.config.snippet.js` | Tailwind theme extension |
| `assets/icons-spec.svg` | Icon attribute template |

Note: the lockup SVGs use live text in Plus Jakarta Sans. Load the font (see `tokens.css`) or have a designer convert the text to outlines before sending files to print or to people who do not have the font.

## 1. Logo

The symbol is three rounded squares rising on a diagonal: learn, plan, act. The first two are Deep Delta Green, the top one is Marigold. The wordmark sets "Odoo" and "Bangladesh" in the same font, weight and size.

| Version | Use |
|---|---|
| Primary | Default, light backgrounds |
| Stacked | Square or narrow spaces: symbol above the wordmark |
| Symbol badge | Avatars, app icon, favicon: white symbol on a Green rounded square (radius about 23% of width) |
| Wordmark only | Where the symbol already appears nearby |
| Reversed | On Green or Ink: white blocks, Marigold top block |
| One colour | Stamps, fax, single-colour print: all blocks in Ink |

**Clear space:** half the symbol height on every side.
**Minimum size:** full lockup 120 px wide (30 mm). Symbol alone 16 px (5 mm). Below 120 px use the symbol only.

**Never**
- Recolour blocks outside the palette.
- Stretch, rotate or outline the lockup.
- Place Odoo's logo or purple (#714B67) in or beside it.
- Use the national flag or its red circle.
- Set it on a busy photo without a solid panel.

**Name in the logo:** the wordmark assumes Odoo's approval covers the name in the logo. If it does not, use the symbol badge with plain text.

## 2. Colour

| Name | Hex | Role |
|---|---|---|
| Deep Delta Green | `#0B5D4B` | Primary: logo, headings, links, icons |
| Marigold | `#E8A33D` | Accent: fills and the top block only, never text on light |
| River Ink | `#14211D` | Body text, dark surfaces |
| Paper | `#F7F5EF` | Page background |
| Mist | `#E4EDE9` | Cards, dividers, quiet panels |

**Balance:** mostly Paper, then Green, Mist, Ink, with Marigold as a small spark (roughly 60 / 20 / 10 / 6 / 4).

**Contrast (approximate)**

| Pair | Ratio | OK for text |
|---|---|---|
| Green on Paper | 7:1 | Yes |
| White on Green | 7.8:1 | Yes |
| Marigold on Ink | 7.6:1 | Yes |
| Marigold on white | 2.2:1 | No, fills and shapes only |

Secondary text on Paper uses `#3D4D48`.

## 3. Typography

| Script | Family | Weights | Use |
|---|---|---|---|
| Latin | Plus Jakarta Sans | 700, 500 | Bold for headlines, Medium for body and UI |
| Bangla | Hind Siliguri | 600, 500 | SemiBold for headlines, Medium for body |
| Bangla fallback | Noto Sans Bengali | | When Hind Siliguri is unavailable |

Both are free on Google Fonts.

**Scale**

| Style | Size / line | Weight | Notes |
|---|---|---|---|
| Display | 44 / 48 | 700 | Tracking -0.02em |
| Heading 1 | 30 / 36 | 700 | Tracking -0.02em |
| Heading 2 | 22 / 28 | 700 | |
| Body | 16 / 24 | 500 | Bangla body 16 / 26 |
| Caption | 13 / 18 | 500 | |

**Rules**
- Bangla: line height about 1.6, never below 15 px, no letter-spacing. Negative tracking is for Latin headings only.
- Sentence case everywhere.
- Mixed Latin and Bangla lines: set the language with `lang="bn"` so the right font applies.

## 4. Icons

24 px grid, 1.75 px stroke, round caps and joins, one colour. Deep Delta Green on light, white on dark. Marigold is for fills, not strokes. Start from `assets/icons-spec.svg`.

Set: five journey steps, plus Business, Professional, Developer, Training, Events, Packages, Consultation.

## 5. Voice

Friendly, plain and practical. Talk to learners, professionals and developers as neighbours, not as a vendor.

- Say: "Learn Odoo with people near you."
- Not: "Leverage best-in-class ERP enablement."

## 6. Applications and legal

- Favicon and avatar use the symbol only (`favicon.svg`, `symbol-badge.svg`).
- Binary Quest's logo appears only in the operator line and on action pages, smaller than the platform logo.
- Footer line: **Operated by Binary Quest Limited. Odoo is a trademark of Odoo S.A.**

## 7. Quick start (web)

```html
<link rel="icon" href="/assets/logo/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/tokens.css">
<a href="/"><img src="/assets/logo/lockup-primary.svg" alt="Odoo Bangladesh" width="200"></a>
```

```css
.button { background: var(--ob-green); color: #fff; border-radius: var(--ob-radius); }
.highlight { background: var(--ob-marigold); color: var(--ob-ink); }
```

## 8. Open items

- Convert lockup text to outlines for print and partner use.
- Confirm Odoo's approval for the name in the logo.
- Draw the full icon set to the spec above.
- Alternative directions explored (Bangla letter ও, community circles, rickshaw-art colour) are kept in the logo-system canvas and are not part of this brand.
