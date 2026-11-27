---
version: alpha
name: "EuroZig Design System"
description: "Design system for every EuroZig surface: eurozig.eu, event pages, the newsletter, slides and social cards, and member tools. Light and dark. Light (paper) is the default token set below."
colors:
  # Core palette (eurozig.eu, state 2026-11: style.css and favicon)
  euBlue: "#003399"
  zigOrange: "#F7A41D"
  ink: "#1F1F1F"
  paper: "#FFFFFF"
  newsprint: "#F0F0F0"
  # Mascot palette (illustration only, never UI)
  ziggoBlue: "#1F61CF"
  ziggoGold: "#D8AA41"
  ziggoNavy: "#162B53"
  # Derived steps
  blue-500: "#3366E0"
  blue-300: "#8AA9FF"
  blue-50: "#E6ECF7"
  night-950: "#0E0E0E"
  night-900: "#161616"
  night-800: "#202020"
  night-700: "#262626"
  red-700: "#B42318"
  red-300: "#FF7B6B"
  # Semantic tokens, light (dark values: see "Semantic tokens")
  background: "{colors.paper}"
  foreground: "{colors.ink}"
  card: "#F7F7F7"
  primary: "{colors.euBlue}"
  primaryForeground: "{colors.paper}"
  secondary: "{colors.newsprint}"
  muted: "{colors.newsprint}"
  mutedForeground: "#595959"
  accent: "{colors.blue-50}"
  border: "#D9D9D9"
  input: "#808080"
  ring: "{colors.euBlue}"
  link: "{colors.euBlue}"
  gutter: "{colors.newsprint}"
  band: "{colors.newsprint}"
  rule: "{colors.ink}"
  destructive: "{colors.red-700}"
  destructiveText: "{colors.red-700}"
  success: "#157F3B"
  warning: "#FACC15"
  info: "#0E7490"
typography:
  wordmark:
    fontFamily: "Inter"
    fontWeight: 700
    letterSpacing: "-0.045em"
    lineHeight: 1
  display:
    fontFamily: "Roboto Slab"
    fontWeight: 600
    lineHeight: 1.15
  lead:
    fontFamily: "Roboto Slab"
    fontWeight: 300
    lineHeight: 1.2
  section:
    fontFamily: "Inter"
    fontWeight: 700
    textTransform: lowercase
    lineHeight: 1.1
  body:
    fontFamily: "Inter"
    fontWeight: 400
    lineHeight: 1.45
  mono:
    fontFamily: "Roboto Mono"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: 0px
  sm: 4px
  md: 6px
  full: 9999px
spacing:
  xs: 5px
  sm: 10px
  md: 15px
  lg: 20px
  xl: 30px
  2xl: 40px
  3xl: 60px
  4xl: 90px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primaryForeground}"
    rounded: "{rounded.full}"
    padding: 11px 20px
  button-secondary:
    backgroundColor: "transparent"
    borderColor: "{colors.input}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    padding: 10px 19px
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: 11px 20px
  input:
    backgroundColor: "{colors.muted}"
    borderColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    padding: 0 20px
    height: 40px
  badge:
    rounded: "{rounded.full}"
    padding: 2px 10px
  logo-block:
    backgroundColor: "{colors.euBlue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    width: 180px
    height: 89px
  teaser:
    backgroundColor: "transparent"
    rounded: "{rounded.none}"
    padding: 15px
  card:
    backgroundColor: "{colors.card}"
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
    padding: 20px
  dialog:
    backgroundColor: "{colors.card}"
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
    padding: 30px
  toast:
    backgroundColor: "{colors.card}"
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
    padding: 15px
---

# EuroZig Design System

## Overview

This is the single design system for **everything EuroZig ships**: the website ([eurozig.eu](https://eurozig.eu), English with German legal pages), event pages (Zig Days, workshops, and Zigtoberfest from 2027, when EuroZig becomes its fiscal host), the newsletter, slides and social cards, printed matter for events, and any member or organizer tool EuroZig builds itself.

The source is the live website as of November 2026: `style.css`, the favicon and the published imagery. This file turns what the site already does into rules, replaces its proprietary fonts with open ones, and fills the gaps (dark mode, status colors, components the site does not have yet). Where the live site and this file disagree, this file is the target; the site is migrated to it.

This file is **prescriptive**. Sections marked **Website** apply to eurozig.eu and event pages; sections marked **Tools** apply to forms-heavy applications (organizer dashboards, CfP, check-in). Everything else applies everywhere. Member administration runs on easyVerein and the newsletter on listmonk; their hosted pages are out of scope, but anything EuroZig can theme there (colors, logo, email templates) follows this file.

### Brand essence

The site is laid out like a community newspaper: a white paper column on a newsprint-grey desk, slab-serif headlines, dotted rules between stories, lowercase section heads with an arrow. That is the brand.

- **EU Blue** (`#003399`, the blue of the European flag) stands for Europe and for the association: a registered non-profit (EuroZig e.V.) that people can trust with membership fees, grants and events. It is the base color: the logo block, links, primary actions.
- **Zig Orange** (`#F7A41D`, the color of the Zig logo) stands for the language and its community. It is the accent: the stars and the Z in the mark, illustrations, one highlight per view. It never carries text on light backgrounds.
- **Ink on paper** keeps everything else calm. Black text, white page, grey desk, dotted rules. No gradients, no shadows on the page, no glossy UI.
- **The mascot** (a blue gecko with gold spots) makes it friendly. It appears in illustrations, never as UI.

*Hello Europe!*

## Brand assets

All assets live under `brand-assets/` in this repository. Consuming repositories include it as a git submodule at `design/`, so from there the path is `design/brand-assets/`. Prefer these assets over substitutes. Never redraw, retype or re-color a logo by hand.

| Path | Content |
| --- | --- |
| `logos/eurozig-mark.svg` | **The mark**, full color: EU Blue field, twelve Zig Orange stars, the Zig mark in the center |
| `logos/eurozig-mark-<color>.svg` | Mark without field, one color: `white`, `blue`, `ink`, `current` (`currentColor`) |
| `logos/eurozig-block.svg` | **Primary website logo**: the 180 × 89 EU Blue block with the white wordmark, as in the site header |
| `logos/eurozig-wordmark-<color>.svg` | Wordmark "EuroZig" alone: `blue`, `ink`, `white`, `current` |
| `logos/eurozig-lockup-<variant>.svg` | Horizontal lockup, mark left of wordmark: `blue`, `ink`, `white` (full-color mark), `mono-white`, `mono-ink` (one color, no field) |
| `logos/favicon/` | `favicon.svg`, `favicon.ico` (16/32/48), PNG at 32, 180 (Apple touch icon) and 512 px |
| `logos/source-zig-mark.svg` | The unmodified Zig logomark from [ziglang/logo](https://github.com/ziglang/logo), the source of the center of the mark |
| `fonts/` | Inter, Roboto Slab and Roboto Mono (variable woff2; latin, latin-ext, greek, cyrillic subsets), `fonts.css`, `manifest.json` and the license files |
| `imagery/mascot-eu-stars.webp` | Mascot in a ring of stars (website lead image) |
| `imagery/mascot-gardening.webp` | Mascot watering a plant (ecosystem support) |
| `imagery/banner-join-us.webp` | "JOIN US!" banner (legacy style, see Imagery) |
| `imagery/photo-zigtoberfest-talk.webp` | Reference for event photography |
| `system/` | Token exports generated from this file (`variables.css`, `variables.dark.css`, `tokens.json`) and the scripts `build-tokens.mjs`, `check-contrast.mjs` and `apply-design-tokens.mjs` |
| `brand.json` | Machine-readable brand summary (names, colors, voice, imagery) for tools and agents |

### Licenses

- **Logos:** the mark and every lockup contain the Zig logomark, which the Zig project licenses under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The EuroZig mark is an adaptation and is shared under the same license. Credit: "Zig logo © the Zig project, CC BY-SA 4.0". The wordmark and the block alone contain no Zig artwork.
- **Fonts:** Inter and Roboto Mono under the SIL Open Font License 1.1, Roboto Slab under the Apache License 2.0. The license files sit next to the fonts.
- **Mascot and photos:** owned by EuroZig. See Open questions for the mascot's license.

## Logo

### Mark geometry

The mark is the European flag's emblem with the Zig logo in its center. It is constructed, not drawn, so it can be rebuilt exactly:

- A square field, side **S**.
- Twelve five-pointed stars, one point up, at the positions of the hours on a clock face, on a circle of radius **S/3** around the center. Each star has an outer radius of **S/18** and an inner radius of 0.382 × the outer radius. These are the proportions of the official EU emblem.
- The Zig logomark, **0.33 S** wide, centered.
- Full color: EU Blue field, Zig Orange stars and Z. The contrast between the two is 5.32:1, so the mark holds up at favicon size.

The stars are Zig Orange, not the EU flag's yellow (`#FFCC00`). This keeps the mark visibly a Zig community mark and not the EU emblem.

### Lockups

| Lockup | File | Use |
| --- | --- | --- |
| **Block** | `eurozig-block.svg` | **Primary on the website.** The header logo: a 180 × 89 px EU Blue block, white wordmark. On screens ≥ 1360 px wide it hugs the left viewport edge. |
| **Horizontal lockup** | `eurozig-lockup-*.svg` | Slides, documents, letterheads, social cards, sponsor walls, partner logos on other sites. The mark is twice the wordmark's cap height; the gap is 0.6 × cap height. |
| **Mark only** | `eurozig-mark*.svg` | Favicon, app icons, avatars (Discord, GitHub, social), stickers, anywhere under the lockup minimum size. |
| **Wordmark only** | `eurozig-wordmark-*.svg` | Only where the mark is already present nearby (e.g. a slide footer under a mark on the title slide). |

The wordmark is "EuroZig" set in Inter Bold with −0.045 em tracking (the −2 px at 46 px of the site header) and converted to outlines. Always use the SVG; do not retype it.

### Clear space and minimum size

- Clear space on all sides: **S/6** for the mark, and the cap height of the wordmark for lockups and the block.
- Horizontal lockup: at least **120 px** wide on screen, 30 mm in print. Below that, use the mark only.
- Mark: at least **16 px** (favicon). At 16 and 32 px use the prerendered `favicon.ico` and `favicon-32.png`.
- Block: always 180 × 89 px in the website header (desktop and mobile). It is not used outside the website header.

### Color variants

Only these combinations are allowed:

| Background | Logo |
| --- | --- |
| Paper, newsprint, any light surface | Full-color mark or lockup with `blue` or `ink` wordmark |
| Ink, dark surfaces | Full-color mark or lockup with `white` wordmark |
| EU Blue | `mono-white` lockup, `mark-white` |
| Photos | Full-color mark or lockup on a solid area of the photo, or `mono-white` on a dark, calm area |
| One-color print (stamps, engraving, fax) | `mono-ink` lockup, `mark-ink` |

In the website header: the block in both modes. In tools: `mark` (full color) in both modes.

### Don'ts

- Do not stretch, rotate, outline, shadow or crop the logo.
- Do not change the star count, star color, star shape or the ring (no 13 stars, no country flags in the stars).
- Do not swap the Zig mark for another symbol, and do not use the Zig logo alone as the EuroZig logo.
- Do not combine the mark with "European Union", "EU" or institutional wording that suggests EuroZig is an EU body or endorsed by one.
- Do not place it on busy imagery without a solid area behind it.
- Do not set "EuroZig" in another font as a substitute for the wordmark. In running text, write **EuroZig** (one word, capital E and Z), the association **EuroZig e.V.**

## Color

### Core palette

| Name | Hex | RGB | Role |
| --- | --- | --- | --- |
| EU Blue | `#003399` | 0/51/153 | Base: logo block, links, primary actions, focus |
| Zig Orange | `#F7A41D` | 247/164/29 | Accent: mark, illustrations, one highlight per view. Fills only, never text on light |
| Ink | `#1F1F1F` | 31/31/31 | Text, dotted rules, the footer rule |
| Paper | `#FFFFFF` | 255/255/255 | The page column |
| Newsprint | `#F0F0F0` | 240/240/240 | The desk around the column, alternating section bands, inputs |

EU Blue is Pantone Reflex Blue, the blue of the European flag. Use the hex value above on screen; in print, use Pantone Reflex Blue C and Pantone 1375 C for the orange.

### Mascot palette

The mascot's colors are for illustrations only. They are not UI colors and have no tokens.

| Name | Hex | Use |
| --- | --- | --- |
| Ziggo Blue | `#1F61CF` | Mascot body |
| Ziggo Gold | `#D8AA41` | Mascot spots, illustrated stars and props |
| Ziggo Navy | `#162B53` | Line work |

### Derived steps

The core colors are too few for a UI with a dark mode. These steps are the only additional colors allowed (besides status and data colors below).

| Step | Hex | Derived from | Use |
| --- | --- | --- | --- |
| `blue-500` | `#3366E0` | EU Blue, lightened | **Primary fill on dark** (white text 5.10:1, 3.55:1 against the page) |
| `blue-300` | `#8AA9FF` | EU Blue, lightened | Links and focus ring on dark |
| `blue-50` | `#E6ECF7` | EU Blue, tint | Hover and active backgrounds on light |
| `night-950` | `#0E0E0E` | Ink, darkened | Dark desk (gutter) |
| `night-900` | `#161616` | Ink, darkened | Dark page column |
| `night-800` | `#202020` | Ink | Dark cards, popovers, dialogs |
| `night-700` | `#262626` | Ink, lightened | Dark muted surfaces |
| `red-700` | `#B42318` | — (status) | Destructive fill, error text on light |
| `red-300` | `#FF7B6B` | — (status) | Error text on dark |

**Why EU Blue is not the dark-mode primary:** it reaches only 1.6:1 against the dark page, so a blue button would disappear as a shape. `blue-500` keeps white labels above 4.5:1 and the button above 3:1 against the page.

**Why orange never carries text:** white on Zig Orange is 2.0:1 and Zig Orange on white is 2.0:1. Orange fills carry ink text (8.07:1); orange text appears only on dark surfaces and only in display sizes.

**Why red is fine here:** the primary is blue (hue 220°) and the accent orange (37°); red (4°) sits close to orange, so destructive actions always pair red with an icon and a verb ("Cancel registration"), and orange is never used for UI state.

### Semantic tokens

These are the tokens components use. On the web they are CSS custom properties `--color-<token>` (see `system/variables.css`); in TypeScript theme objects they are camelCase (`mutedForeground`).

| Token | CSS variable | Dark | Light | Use |
| --- | --- | --- | --- | --- |
| `background` | `--color-background` | `#161616` | `#FFFFFF` | Page column |
| `foreground` | `--color-foreground` | `#EDEDED` | `#1F1F1F` | Default text and icons |
| `card` | `--color-card` | `#202020` | `#F7F7F7` | Cards and list containers (Tools), notes |
| `card-foreground` | `--color-card-foreground` | `#EDEDED` | `#1F1F1F` | Text on cards |
| `popover` | `--color-popover` | `#202020` | `#FFFFFF` | Menus, tooltips |
| `popover-foreground` | `--color-popover-foreground` | `#EDEDED` | `#1F1F1F` | Text in popovers |
| `primary` | `--color-primary` | `#3366E0` | `#003399` | Primary action fill, logo block |
| `primary-foreground` | `--color-primary-foreground` | `#FFFFFF` | `#FFFFFF` | Text on primary |
| `secondary` | `--color-secondary` | `#262626` | `#F0F0F0` | Secondary button fill, neutral badges |
| `secondary-foreground` | `--color-secondary-foreground` | `#EDEDED` | `#1F1F1F` | Text on secondary |
| `muted` | `--color-muted` | `#262626` | `#F0F0F0` | Input fill, code blocks, skeletons |
| `muted-foreground` | `--color-muted-foreground` | `#A6A6A6` | `#595959` | Captions, meta lines, placeholders |
| `accent` | `--color-accent` | `#1D2A4A` | `#E6ECF7` | Hover, active nav item, selected row |
| `accent-foreground` | `--color-accent-foreground` | `#EDEDED` | `#1F1F1F` | Text on accent |
| `destructive` | `--color-destructive` | `#B42318` | `#B42318` | Filled destructive button (confirm dialog only) |
| `destructive-foreground` | `--color-destructive-foreground` | `#FFFFFF` | `#FFFFFF` | Text on destructive |
| `destructive-text` | `--color-destructive-text` | `#FF7B6B` | `#B42318` | Error text, error borders, error icons |
| `success` | `--color-success` | `#157F3B` | `#157F3B` | Success badge fill, success icon |
| `success-foreground` | `--color-success-foreground` | `#FFFFFF` | `#FFFFFF` | Text on success |
| `warning` | `--color-warning` | `#FACC15` | `#FACC15` | Warning badge fill, warning icon |
| `warning-foreground` | `--color-warning-foreground` | `#1F1F1F` | `#1F1F1F` | Text on warning |
| `info` | `--color-info` | `#0E7490` | `#0E7490` | Info badge fill, info icon |
| `info-foreground` | `--color-info-foreground` | `#FFFFFF` | `#FFFFFF` | Text on info |
| `border` | `--color-border` | `#333333` | `#D9D9D9` | Card borders, table dividers (decorative) |
| `input` | `--color-input` | `#757575` | `#808080` | Outline-button, checkbox and Tools input borders |
| `ring` | `--color-ring` | `#8AA9FF` | `#003399` | Focus ring (2 px, offset 2 px) |
| `link` | `--color-link` | `#8AA9FF` | `#003399` | Inline links, linked headlines on hover |
| `gutter` | `--color-gutter` | `#0E0E0E` | `#F0F0F0` | The desk: the page outside the column, the top bar |
| `band` | `--color-band` | `#1F1F1F` | `#F0F0F0` | Alternating section bands inside the column |
| `band-gutter` | `--color-band-gutter` | `#1A1A1A` | `#DDDDDD` | A band's extension into the desk (band at 92 % brightness on light) |
| `rule` | `--color-rule` | `#8A8A8A` | `#1F1F1F` | Dotted rules, the footer rule |
| `brand-blue` | `--color-brand-blue` | `#003399` | `#003399` | Logo block, the mark field, brand blocks |
| `brand-orange` | `--color-brand-orange` | `#F7A41D` | `#F7A41D` | Mark, highlight marker, illustrations |

### Contrast (computed)

Generated by `node brand-assets/system/scripts/check-contrast.mjs` (run from the repository root), which reads the table above. Re-run it after every token change. Text needs ≥ 4.5:1 and UI boundaries/icons ≥ 3:1 (WCAG 2.2 AA). Decorative borders (`border`) and the dotted rules are exempt.

<!-- contrast:start -->
| Pair | Dark | Light | Minimum | Result |
| --- | --- | --- | --- | --- |
| `foreground` on `background` | 15.46 | 16.48 | 4.5 | pass |
| `card-foreground` on `card` | 13.92 | 15.39 | 4.5 | pass |
| `muted-foreground` on `background` | 7.43 | 7.00 | 4.5 | pass |
| `muted-foreground` on `card` | 6.69 | 6.54 | 4.5 | pass |
| `muted-foreground` on `muted` | 6.22 | 6.15 | 4.5 | pass |
| `primary-foreground` on `primary` | 5.10 | 10.86 | 4.5 | pass |
| `secondary-foreground` on `secondary` | 12.93 | 14.46 | 4.5 | pass |
| `accent-foreground` on `accent` | 12.10 | 13.90 | 4.5 | pass |
| `destructive-foreground` on `destructive` | 6.57 | 6.57 | 4.5 | pass |
| `destructive-text` on `background` | 7.15 | 6.57 | 4.5 | pass |
| `destructive-text` on `card` | 6.44 | 6.14 | 4.5 | pass |
| `success-foreground` on `success` | 5.08 | 5.08 | 4.5 | pass |
| `warning-foreground` on `warning` | 10.76 | 10.76 | 4.5 | pass |
| `info-foreground` on `info` | 5.36 | 5.36 | 4.5 | pass |
| `popover-foreground` on `popover` | 13.92 | 16.48 | 4.5 | pass |
| `foreground` on `band` | 14.08 | 14.46 | 4.5 | pass |
| `muted-foreground` on `band` | 6.77 | 6.15 | 4.5 | pass |
| `foreground` on `gutter` | 16.49 | 14.46 | 4.5 | pass |
| `link` on `background` | 7.93 | 10.86 | 4.5 | pass |
| `link` on `card` | 7.14 | 10.14 | 4.5 | pass |
| `link` on `band` | 7.22 | 9.53 | 4.5 | pass |
| `brand-blue` on `brand-orange` | 5.32 | 5.32 | 3 | pass |
| `input` on `background` | 3.93 | 3.95 | 3 | pass |
| `input` on `card` | 3.54 | 3.69 | 3 | pass |
| `ring` on `background` | 7.93 | 10.86 | 3 | pass |
| `ring` on `card` | 7.14 | 10.14 | 3 | pass |
| `primary` on `background` | 3.55 | 10.86 | 3 | pass |
<!-- contrast:end -->

### Status colors

Status colors are not brand colors. They carry fixed meaning and are never used for decoration or as data series.

| Status | Token | Meaning |
| --- | --- | --- |
| Success | `success` | Subscribed, registered, paid, accepted |
| Warning | `warning` | Few seats left, action needed, deadline soon |
| Destructive / error | `destructive`, `destructive-text` | Failed, cancelled, rejected, irreversible action |
| Info | `info` | Online event, informational, in review |
| Neutral | `secondary` / outline | Past, draft, closed |

Status is never shown by color alone: always pair it with a label, and in toasts and inline messages with an icon. Zig Orange is never a status color: an orange badge would read as "warning".

### Data visualization palette

Six categorical colors, led by the brand blue and orange. They were validated with the dataviz palette validator (`validate_palette.js`): lightness band, chroma floor, color-vision-deficiency (CVD) separation and normal-vision separation between adjacent slots, in both modes.

| Slot | Hue | Light | Dark |
| --- | --- | --- | --- |
| 1 | blue | `#1F61CF` | `#4A7FF0` |
| 2 | orange | `#C27A0E` | `#C07E10` |
| 3 | teal | `#0E9384` | `#14A898` |
| 4 | violet | `#7C4DDB` | `#9B7BF0` |
| 5 | magenta | `#C2307A` | `#E0509A` |
| 6 | sky | `#2189CC` | `#2F95DB` |

- **Validation results:**
  - Worst adjacent CVD ΔE: 12.0 light (teal ↔ orange, protan), 12.4 dark (sky ↔ magenta, protan). The target is ≥ 8.
  - Worst adjacent normal-vision ΔE: 20.2 light, 17.8 dark. The floor is 15.
  - All slots reach ≥ 3:1 against `background`, `card` and `band` in both modes.
- **Slot 2 is not Zig Orange.** `#F7A41D` reaches only 2.0:1 on paper; slot 2 is a darker step of the same hue.
- **Fixed order:** assign slots in this order and never cycle them. Color follows the entity, not its rank. Example (treasurer report): Events = 1, Grants = 2, Infrastructure = 3, Admin = 4.
- **Series limits:** at most 6 series in line and bar charts (fold the rest into "Other" in `muted-foreground`), at most 3 in scatter charts.
- **Status colors are reserved.** Never use them as series.
- **Chart chrome:** axes and grid lines in `border`, axis labels in `muted-foreground` at 13 px, values and legends in text tokens. Lines 2 px, markers ≥ 8 px, 2 px surface gap between stacked segments.
- **Sequential scales:** EU Blue from `blue-50` to `#003399`. Never a rainbow.

### Gradients

None. The brand is flat, like print. No gradients on surfaces, buttons, type or images. The only "pattern" is the dotted rule.

## Typography

| Family | Role | Replaces on the live site |
| --- | --- | --- |
| **Inter** | Sans: wordmark, navigation, section heads, body text, forms, UI | "Helvetica Neue", Arial |
| **Roboto Slab** | Slab serif: headlines, kickers, lead paragraphs, meta lines | Rockwell (with Roboto Slab as fallback) |
| **Roboto Mono** | Code, `eurozig init`-style headlines, IDs, amounts in tables | — |

All three ship as variable fonts (weights 100–900) with latin, latin-ext, greek and cyrillic subsets, so names and talk titles in every official EU language render in the brand faces. The `unicode-range` in `fonts.css` makes browsers download only the subsets a page uses.

Fallback stacks:

- Sans: `Inter, "Helvetica Neue", Arial, ui-sans-serif, system-ui, sans-serif`
- Serif: `"Roboto Slab", Rockwell, Georgia, ui-serif, serif`
- Mono: `"Roboto Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

### Website scale

Derived from the live `style.css`. Desktop sizes; the mobile column applies at ≤ 768 px.

| Role | Family | Weight | Desktop | Mobile | Notes |
| --- | --- | --- | --- | --- | --- |
| Wordmark | — | — | 46 px | 46 px | Always the SVG (`eurozig-block.svg`), never live text |
| Kicker | Roboto Slab | 400 | 15 / 18 px | 15 px | Above the H1 and on teasers: "Hello Europe!", a date, "What's happening" |
| H1 | Roboto Slab | 600 | 31 / 37 px | 28 px | One per page |
| Lead | Roboto Slab | 300 | 25 / 30 px | 21 px | The paragraph under the H1, and body text of short pages (FAQ, join) |
| Section head | Inter | 700, lowercase | 25 / 28 px | 22 px | Always followed by " →": "our initiatives →" |
| H3 / teaser title | Roboto Slab | 600 | 25 / 29 px | 22 px | Teaser titles, FAQ questions |
| Body | Inter | 400 | 17 / 25 px | 16 px | Teaser text and articles. Measure ≤ 70ch |
| Meta | Roboto Slab | 400 | 15 / 18 px | 15 px | "October 11, 2026 · Online (EuroZig Discord)" |
| Navigation | Inter | 400 | 16 px | 16 px | Lowercase: "club events news faq" |
| Top bar, caption, form text | Inter | 500 / 400 | 14–15 px | 14 px | |
| Code | Roboto Mono | 400 | 15 px | 14 px | Inline code at 0.9 em |

- Letter spacing: 0 everywhere except the wordmark.
- **Lowercase** is a brand trait: section heads and navigation. Headlines and titles use title case as written by the author ("Hosting Conferences and Workshops"); buttons use sentence case ("Become a member").
- Set `lang` on every page (`en`, `de`) and keep `hyphens: auto` on the column, as the live site does: German compounds need it in two-column teasers.

### Tools scale

The website sizes are for reading. Tools use this scale. Implement it once as text variants and do not hand-roll sizes in features.

| Role | Size / line height | Weight | Family | Use |
| --- | --- | --- | --- | --- |
| Page title | 24 / 32 | 600 | Roboto Slab | One per screen |
| Section title | 18 / 26 | 600 | Inter | Sections, dialog titles |
| Card title | 16 / 24 | 600 | Inter | Card and row titles |
| Body | 14 / 20 | 400 | Inter | Default UI text; labels 500 |
| Caption | 12 / 16 | 400 | Inter | Hints, timestamps, axis labels |
| Overline | 12 / 16 | 600, lowercase, `tracking-wide` | Inter | Group labels |
| Mono | 13 / 20 | 400 | Roboto Mono | IDs, ticket codes, amounts |

## Shape, spacing, rules, motion

### Radius

Newspaper rectangles and pill controls. Nothing in between on the website.

| Token | Value | Use |
| --- | --- | --- |
| `rounded.none` | 0 | **Website:** blocks, images, teasers, bands, the logo block, code blocks |
| `rounded.sm` | 4 px | Checkboxes, inline code, Tools menu items |
| `rounded.md` | 6 px | **Tools only:** cards, dialogs, toasts, popovers |
| `rounded.full` | 9999 px | Buttons, text inputs, badges, avatars: the pill |

### Spacing

- 5 px base grid, as on the live site (`--pad: 15px`). Tokens: 5, 10, 15, 20, 30, 40, 60 and 90 px.
- **Website:**
  - Page column 1020 px, centered on the `gutter`.
  - Column padding (`--pad`) 15 px; teasers are padded 15 px on all sides except the bottom.
  - Sections end with 40 px of bottom padding.
  - Paragraph spacing 15 px; heading to text 10 px.
- **Tools:** screen padding 20 px (30 px ≥ 768 px), 20 px between cards, card padding 20 px, max content width 1020 px, forms max 600 px.

### Rules

The dotted rule is EuroZig's signature. It separates the header, every section and two teasers side by side.

- **Dotted rule:** 2 px high, dots of 0.8 px radius every 6 px, in `rule`. Horizontal rules run the full viewport width; vertical rules (between two teasers) run inside the column.

  ```css
  .rule { height: 2px; background: var(--pattern-dot) 0 50% / 6px 6px repeat-x; }
  .rule-vertical { width: 2px; background: var(--pattern-dot) 50% 0 / 6px 6px repeat-y; }
  ```

- **Solid rule:** 2 px `rule`, only above the footer.
- **Borders:** 1 px `border` for Tools cards and tables, `input` for interactive boundaries. The website has no boxed cards.
- **Elevation:** none on the website. In Tools, elevation comes from surface steps (background → card → popover); shadows only on overlays (`0 8px 24px rgb(0 0 0 / 0.16)` light, `0 8px 24px rgb(0 0 0 / 0.5)` dark). Dialog overlay `rgb(31 31 31 / 0.5)`.

### Focus

Every interactive element shows a visible focus ring on keyboard focus: 2 px `ring`, 2 px offset. Text inputs on the website use a 2 px `ring` outline without offset (the pill has no border to offset from). Never remove focus outlines without a replacement.

### Motion

Calm, like paper:

- Color and underline transitions 100 ms; reveals 250 ms; cubic ease-out.
- Buttons brighten 20 % on hover (`filter: brightness(1.2)`, as on the live site) on dark fills; on dark mode `blue-500` they darken 10 % instead.
- No parallax, no scroll-jacking, no looping animation. The mascot does not move on the website.
- Respect `prefers-reduced-motion`: drop movement, keep opacity changes.

## Components

Every component uses theme tokens (CSS custom properties from `system/variables.css`, or Tailwind classes mapped to them), never hex values. Tools components follow the shadcn/ui vocabulary.

### Button

| Variant | Look | Use |
| --- | --- | --- |
| `primary` | Pill, `primary` fill, `primary-foreground` label, 14.5 px bold | The one main action of a view: "Subscribe", "Become a member", "Register" |
| `secondary` | Pill, transparent, 1 px `input` border, `foreground` label | Secondary actions: "Add to calendar", "Cancel" |
| `ghost` | Transparent, `accent` on hover | Icon buttons, low-emphasis actions |
| `link` | `link` text, underline on hover | Inline navigation: "← all events", "Become a member" |
| `destructive` | Pill, `destructive` fill, white label | **Only** the confirm button of a destructive confirm dialog |

- **Sizes:** default 40 px high (11 × 20 px padding); `sm` 32 px (6 × 14 px, 13 px label); `lg` 48 px (14 × 26 px, 16 px label) for the hero and mobile primary actions.
- **Labels:** sentence case, a verb first, no exclamation marks ("Subscribe", not "SUBSCRIBE!"). Icons (lucide, 16 px, stroke 2) before the label, only when they add meaning.
- **States:** hover brightens (see Motion); pressed scale 0.98; focus `ring`; disabled 50 % opacity; loading keeps the width and shows a spinner in the label color.
- **At most one primary per view.** The header's "become a member" link is a text link on the website, not a second primary.

### Page frame (Website)

- The body is `gutter`. The column (1020 px, `background`) sits centered on it.
- **Top bar:** 52 px, `gutter`, right-aligned links at 14 px Medium ("login" to the easyVerein member area; a language switch "en / de" when pages exist in both).
- **Header:** sticky, 89 px, `background`, dotted rules at top and bottom across the full viewport. The logo block on the left (24 px gap), then the navigation in lowercase: club, events, news, faq, become a member. On screens ≥ 1360 px the block is pinned to the left viewport edge.
- **Mobile (≤ 768 px):** the header wraps; the logo stays, the navigation moves to its own row under a dotted rule, scrolling horizontally if it overflows. No hamburger menu: five links fit.

### Lead article (Website)

The opener of every page.

- Text left, image right (image max 45 % of the width and max 230 px high, sized by height, vertically centered, 30 px gap).
- Kicker (slab 15 px), H1 (slab 31 px 600), lead paragraph (slab 25 px 300).
- The image is the mascot or an event photo; on mobile it stacks above the text at max 70 % width.

### Section (Website)

- Opens with a section head: Inter 700, lowercase, 25 px, followed by " →". When the section has its own page, the head links to it ("events →" links to `/events/`).
- Odd sections sit on a `band`, extended into the desk with `band-gutter` across the full viewport. Even sections sit on `background`.
- A dotted rule across the full viewport sits above every section.
- Contents: teasers in a two-up grid. A lone teaser fills the width (its image max 300 px high, `object-fit: cover`).

### Teaser (Website)

- Image (full teaser width, no radius), H3 (slab 25 px 600), body (17 px), optional meta line.
- Two teasers side by side are separated by a vertical dotted rule; on mobile they stack, separated by a horizontal dotted rule inset by 15 px.
- Linked teasers: the H3 is the link, in `foreground`; it underlines on hover. Never wrap the whole teaser in a link.

### Event teaser and event page (Website)

- **Teaser:** H3 linked to the event page, meta line in slab 15 px: `date · place` (e.g. "October 11, 2026 · Online (EuroZig Discord)"), one paragraph. Optional badge after the meta line: `Online` (info), `Few seats left` (warning), `Sold out` or `Cancelled` (destructive), `Past` (outline).
- Upcoming events are sorted soonest first; past events latest first, under "past →". An empty upcoming list shows a sentence, never an empty heading: "No events planned right now. Want to organize one in your city? Get in touch!"
- **Event page:** kicker with the date range, H1 the event name, meta line `date – date · city (country)`. Then: the pitch (lead), times and venue with full address, the agenda as an ordered list, and one primary sign-up button. Times in 24 h with the time zone: "13:00–16:00 CEST". Ends with a "← all events" link.

### News item (Website)

- Kicker: the publication date. H1: the title. An optional mono subhead in `code` style for playful headers (`eurozig init`).
- Photos full column width, caption 14 px `muted-foreground`.
- Sign-offs by people use the slab lead style: "Your new EuroZig Board: David, Jan and Julian."
- The news index offers an RSS feed (`/news/index.xml`), linked in the intro.

### FAQ (Website)

- Questions as H2 in slab 25 px 600, answers in the lead style. Plain page, no accordion: every answer is visible and searchable, and every question has an anchor id so it can be linked from Discord or email.
- Legal caveats ("This is not legal advice") open the answer, in plain text, not a warning box.

### Documents (Website)

- A list of documents, each with the English and German version side by side: "**Bylaws**: English · Satzung (German)". The binding language is named once in the intro.
- Links to PDFs say so in the link title or with a 14 px `FileText` icon.

### Newsletter form (Website)

- Pill inputs: 40 px high, max 320 px wide, `muted` fill, no border, 20 px horizontal padding, 15 px text, `ring` outline on focus.
- Email first (required), name second (optional, says so in the placeholder), then the captcha widget, then a `primary` "Subscribe" button.
- Below the form, the consent sentence in 15 px: "By signing up to the list, you are agreeing to us storing your name and e-mail address."
- Success and error replace the form in place with an inline note and icon; they never rely on a browser alert.

### Badge

- Pill (`rounded.full`), 2 × 10 px padding, 12 px Medium label, optional 6 px dot in the label color.
- Variants: `success`, `warning`, `destructive`, `info` (solid fill with the matching foreground), `secondary` (neutral fill), `outline` (1 px `input` border).
- A single `highlight` variant exists for marketing ("New", "Call for papers open"): `brand-orange` fill with `foreground` ink text (dark mode: ink `#1F1F1F` text as well). At most one per view, never for status.

### Notes and callouts

- **Inline note:** `muted` box, `rounded.none` on the website (`rounded.md` in Tools), 15 px padding, an `Info` icon in `muted-foreground`, 15 px text. For warnings and errors, color only the icon with the status color; never a colored box background.
- **Code block:** `muted` background, Roboto Mono 15 px, 15 px padding, horizontal scroll, no radius on the website.

### Footer (Website)

- 40 px above it, a 2 px solid `rule`, then the footer content with 20 px top padding.
- Legal links as bilingual pairs: "Imprint / Impressum", "Privacy Policy / Datenschutzerklärung". Later columns (contact, Discord, GitHub, RSS) use 20 px bold headings and 15.5 px links.
- No logo in the footer: the header block is always in view.

### Tools components

Organizer and member tools use the same tokens with the Tools scale:

- **Card:** `card` surface, 1 px `border`, `rounded.md`, 20 px padding, no shadow.
- **Input and select:** 36 px high (44 px on mobile), `background` fill, 1 px `input` border, `rounded.full` for single-line inputs and `rounded.md` for text areas, 14 px text. Label above (14 px Medium), hint below (12 px `muted-foreground`), replaced by the error (12 px `destructive-text` with `AlertCircle`) on error.
- **Table:** 1 px `border` row dividers, 13 px header in `muted-foreground`, amounts right-aligned in mono.
- **Dialog:** `card` surface, `rounded.md`, 30 px padding, overlay shadow. 480 px for confirms, 640 px for forms. Footer: secondary (left), primary or destructive (right). Destructive confirms repeat the action in the button ("Delete event").
- **Toast:** `card` surface, 1 px `border`, `rounded.md`, max 420 px, icon in the status color, auto-dismiss after 4 s (errors 8 s). Toasts confirm; they never ask.
- **Empty state:** 24 px icon in a 56 px `muted` circle, 16 px semibold title, 14 px description that says what to do next. The mascot may appear in empty states of tools at max 160 px.

### Icons

- lucide, stroke 2 (1.5 at 18 px and above in navigation). 16 px inline and in buttons, 20 px for back and close, 24 px in empty states.
- Icon color follows the text token of its context.
- Text arrows are part of the voice: "→" after section heads and "←" in back links are characters, not icons.

## Layout

### Website

- **Breakpoints:** 768 px (one column below) and 1360 px (logo block pinned to the viewport edge above). Define them once per codebase.
- Column 1020 px on the `gutter`; content fills the column with 15 px padding.
- Two-up teaser grid inside sections; one column below 768 px.
- Long-form text (news, FAQ, event pages) runs the column width in the lead style; body-size articles keep a measure ≤ 70ch.
- **Light by default** (paper). Dark mode follows `prefers-color-scheme`, with a toggle in the top bar once it ships; both use the same tokens.

### Event and campaign pages

A sub-event (e.g. Zigtoberfest 2027) may add one key image and its own name in the lead article, but keeps the frame, the block logo, the fonts and the tokens. A sub-brand logo, if any, sits in the lead article, never in the header.

### Slides and social cards

- **Slides (16:9):** `background` paper with the dotted rule under the title area; title in Roboto Slab 600, body in Inter. Title slide: horizontal lockup top left, mascot illustration right. Section slides: an EU Blue full bleed with the white section head in lowercase with " →". Code in Roboto Mono on `muted`. Footer: wordmark and slide number in 14 px `muted-foreground`.
- **Social cards (1200 × 630):** paper background, kicker + H1 in slab, the mark bottom left, optional mascot right. One message per card.
- **Print** (posters, badges, stickers): ink on paper plus EU Blue and Zig Orange as spot colors. Stickers use the mark (die-cut square) or the mascot.

## Voice and tone

- **Adjectives:** friendly, curious, open, European, practical.
- **Tone:** a community newsletter written by members. Warm, a little playful ("Hello Europe!", `eurozig init`, Zigtoberfest), always concrete: dates, places, times, what happens and how to take part.
- **Languages:** English is the working language. Legal documents and pages (Satzung, Impressum, Datenschutz) exist in German and English, linked as pairs; the German version is binding where the law requires it. Write for non-native speakers: short sentences, no idioms that only work in one country.
- **Vocabulary:**
  - Use: Zig community, members, Zig Days, workshops, Zigtoberfest, meetup, open source, grants, "get in touch", "become a member".
  - Write the names right: **EuroZig**, **EuroZig e.V.**, **Zig Software Foundation (ZSF)**, **Zig**.
  - Avoid: implying an affiliation with the ZSF or the European Union, corporate pathos ("leverage", "synergies"), marketing superlatives, gendered address ("guys").
- **Dates and numbers:** "September 12, 2026" in English, "12. September 2026" in German; ranges with an en dash; times 24 h with zone ("10:30 CEST"); amounts with the euro sign after the number in German ("24 €") and before it in English ("€24").
- **Microcopy:** sentence case, buttons start with a verb, errors say what happened and what to do ("Enter an e-mail address so we can send you the newsletter.").

## Imagery

- **Mascot:** the blue gecko with gold spots and navy line work (`imagery/mascot-*.webp`). Flat cartoon, white or transparent background, one action per illustration that explains the topic (watering a plant = supporting the ecosystem; stars = Europe; a mailbox = the newsletter). Place it on paper, never on photos or busy backgrounds. Do not recolor it, and do not draw it in other styles without the illustrator.
- **Photos:** real EuroZig and Zig community events: talks, venues, people at tables. Candid, available light, people doing things together. Ask before publishing recognizable faces; prefer wide shots.
- **Avoid:** stock photos, generic "coding" images, AI-generated people, EU institutional imagery (Brussels buildings, flags on poles), other mascots without the Zig project's credit.
- **Legacy banner:** `banner-join-us.webp` uses an off-palette blue (`#5070FF`) and a condensed uppercase face. New banners use paper or EU Blue, Roboto Slab, and the mascot. Replace the legacy banner when it is next updated.

## Do's and don'ts

**Do**

- Use semantic tokens (`var(--color-foreground)`, `bg-primary`), never hex values in components.
- Keep the newspaper grammar: paper column on newsprint, dotted rules, lowercase section heads with " →", slab headlines.
- Keep one primary (blue pill) action per view.
- Write dates, places and times on every event, in the meta-line format.
- Pair every status with a label, and every toast or inline message with an icon.
- Credit the Zig logo (CC BY-SA 4.0) wherever the mark is distributed as a file.
- Check contrast with the script after changing any token.

**Don't**

- Don't put text on Zig Orange other than ink, or orange text on paper.
- Don't use Zig Orange or EU Blue for status.
- Don't use gradients, drop shadows on the page, or rounded cards on the website.
- Don't add a second sans or serif. Inter, Roboto Slab and Roboto Mono only.
- Don't uppercase headlines or buttons; lowercase belongs to section heads and navigation.
- Don't suggest affiliation with the European Union or the Zig Software Foundation.
- Don't place a filled destructive button outside a confirm dialog.

## Open questions

- **Mascot:** the files call it "Ziggo" (`EuroZiggoSquare.webp`). Confirm the name, the illustrator credit and the license under which others (event organizers, Zig Days) may use it.
- **Wordmark face:** the live header sets "EuroZig" in the visitor's Helvetica Neue or Arial. The SVG wordmark is outlined from Inter Bold so it looks the same everywhere. Confirm Inter Bold, or supply a drawn wordmark.
- **EU emblem:** the mark adapts the proportions of the EU emblem. The European Commission permits third-party use of the emblem when it does not suggest EU endorsement. The orange stars and the Zig center are meant to keep that distance; confirm with the board before printing merchandise in volume.
- **Dark mode:** the live site is light only. The dark tokens are defined but not yet validated in the real layout.
- **Zigtoberfest:** whether Zigtoberfest keeps its own visual identity under EuroZig as fiscal host from 2027, or moves into this system as an event page.
- **Print colors:** Pantone Reflex Blue C and 1375 C are nominal matches. Confirm with the first print run.
