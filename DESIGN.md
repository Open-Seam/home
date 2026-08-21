---
name: Open Seam Studio
description: Independent-studio site. One blue, a display serif, a published price.
colors:
  ground: "#eceae6"
  plate: "#f7f6f3"
  ink: "#181b1e"
  mute: "color-mix(in srgb, #181b1e 72%, #eceae6)"
  accent: "#2881e0"
  accent-soft: "#69abf0"
  on-accent: "#f7f6f3"
  line: "color-mix(in srgb, #181b1e 14%, transparent)"
typography:
  display:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Palatino, serif"
    fontSize: "clamp(2.6rem, 5.4vw, 5.25rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Palatino, serif"
    fontSize: "clamp(1.8rem, 3vw, 2.4rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Source Serif 4, Iowan Old Style, Palatino Linotype, Palatino, serif"
    fontSize: "1.35rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Libre Franklin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "-0.011em"
  label:
    fontFamily: "Libre Franklin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    letterSpacing: "0.12em"
rounded:
  sm: "0.45rem"
  md: "0.5rem"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  gutter-sm: "1.35rem"
  page: "72rem"
  measure: "38rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
    padding: "0.55rem 1.05rem"
    height: "2.7rem"
  button-primary-hover:
    backgroundColor: "color-mix(in srgb, #2881e0 86%, #181b1e)"
    textColor: "{colors.on-accent}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.55rem 1.05rem"
    height: "2.7rem"
  input:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.7rem 0.8rem"
---

# Design System: Open Seam Studio

## Overview

**Creative North Star: "The independent studio, played straight"**

This is the category-standard studio site executed without irony: off-white ground, one blue, a display serif for the sentence and the number, a grotesque for everything that navigates or labels. Craft is the finish of Squarespace marketing, a competent local digital-agency site, and a polished freelance studio landing — type, space, hierarchy, one obvious action — not their layouts and not a portfolio grid.

The cloth-and-seam rendering is retired. A seam left open remains a *verbal* idea on About, not a chrome motif. Work is omitted from the public IA until real Work exists.

**Key Characteristics:**
- Light ground, daytime desk light
- One blue, used for action and step numerals
- Source Serif 4 for the offer; Libre Franklin for UI
- Hairlines and a single lifted plate, not a card system
- No kickers, no Work nav, no we

## Colors

Restrained: neutrals plus one blue. Color is a job, not decoration.

### Primary
- **Action Blue** (`#2881e0`): primary buttons, focused rings, the email link, Care’s “Most common” label. The thing you can do.
- **Step Blue** (`#69abf0`): large step numerals and the price plate’s leading bar. Lighter so it can sit at display size without shouting down the ink.

### Neutral
- **Desk Ground** (`#eceae6`): the page field. Sampled from the approved Home comp.
- **Plate** (`#f7f6f3`): the price plate and field fills. Slightly lighter than ground.
- **Ink** (`#181b1e`): headlines and body.
- **Mute** (ink mixed 72% into ground): secondary copy. Never a raw gray.
- **Line** (ink at 14%): header, footer, and band rules.
- **On Accent** (`#f7f6f3`): type on filled buttons.

**The One Blue Rule.** There is one accent family. Do not add a second brand color, a gold, or a terracotta. If it is not ink, ground, plate, or this blue, it does not ship.

**The No-Gray Rule.** Secondary text is ink mixed into ground. A `#666` or `gray` token is a defect.

## Typography

**Display Font:** Source Serif 4 (Iowan Old Style, Palatino)
**Body Font:** Libre Franklin (system UI sans)

**Character:** A high-optical-size display serif carries the offer and the published price. A workhorse grotesque runs nav, body, forms, and buttons. The pairing is conventional on purpose.

### Hierarchy
- **Display** (600, `clamp(2.7rem, 5.6vw, 5.45rem)`, 1.02, tracking `-0.035em`): Home headline. Cap 6rem. Optical size 60. Three lines; do not wrap “Still your business.”
- **Headline** (600, `clamp(1.8rem, 3vw, 2.4rem)`): band titles, About/Contact page titles slightly larger via page-hero.
- **Title** (600, `1.35rem`): step titles, price-plate offer lines as stacked serif.
- **Body** (400, `1.0625rem`, 1.55): lede, FAQs, About prose. Measure about `38rem`.
- **Label** (600, `0.72rem`, tracking `0.12em`, uppercase): primary nav.

**The Sentence Rule.** Headings carry their own weight. Do not add a kicker or eyebrow above them.

## Layout

A single column inside `.frame`, padded by `--gutter` (`clamp(1.25rem, 4vw, 3.5rem)`; `1.35rem` below 560px). Content maxes at `72rem`. Header and footer hairlines go edge to edge; their type stays on the gutter.

Home first viewport is one Deal block: the sentence and the $1,500 at display strength, supporting plate type at Title scale, three numbered steps as a coda. Below 860px the split, steps, plans, and price pair stack. Nav wraps. Primary buttons in `.actions` go full width; other buttons stay hug-content. Care and FAQs stay quieter than this peak.

**The First-Screen Rule.** At 1280×720 the Owner must be able to read the headline, the $1,500, the two actions, and all three step bodies without scrolling.

## Elevation & Depth

Mostly flat. Depth is tonal (plate on ground) plus one soft offset shadow on the price plate.

### Shadow Vocabulary
- **Plate lift** (`0 10px 28px color-mix(in srgb, #181b1e 8%, transparent)`): only on `.price-plate`.

**The One Lift Rule.** Do not shadow bands, FAQs, or plan columns. If everything lifts, nothing does.

## Motion

One authored moment: the published-price plate’s leading bar draws top to bottom, and the plate lift settles with it. The $1,500 is already there — the number does not wipe, count, or float in. Buttons acknowledge hover in 150ms. No section reveals, no scroll choreography, no second entrance.

Respect `prefers-reduced-motion`: skip the bar draw and lift; keep the plate fully painted and keep the color change on buttons.

## Shapes

Controls and fields use a small radius (`0.45rem`). The price plate uses `0.5rem` with `overflow: hidden` so the 6px leading bar follows the corner. No pills. No hard-offset neobrutalist shadows.

**The Plate Bar Rule.** A 6px blue leading bar belongs only to the published-price plate, where the approved Home comp put it. It is not a card, list, or alert pattern.

## Components

### Buttons
- **Shape:** 0.45rem radius, min-height 2.7rem, padding 0.55rem 1.05rem, 600 weight.
- **Primary:** Action Blue fill, on-accent type. Hover mixes the blue 86% toward ink.
- **Ghost:** transparent, ink type, 1px ink-at-22% hairline. Hover fills plate and inks the border.
- **Disabled / sending:** 0.6 opacity, wait cursor.
- **Focus:** 2px accent outline, 3px offset.

### Cards / Containers
- **Price plate:** plate fill, 0.5rem corners, 6px accent-soft leading bar, plate-lift shadow. Stacked display serif for the offer lines. Not a generic card.
- **Plans:** no box; a top hairline and type. Care stays quieter than the Rebuild price.

### Inputs / Fields
- **Style:** plate fill, line border, 0.45rem radius, padding 0.7rem 0.8rem.
- **Focus:** 2px accent outline, 1px offset, border transparent.
- **Invalid:** maroon mixed from ink (`color-mix(in srgb, #9b2c2c 70%, #181b1e)`).
- **Caret:** accent.

### Navigation
- **Style:** wordmark in Source Serif 4 at 1.2rem. Links in label type, mute at rest, ink on current and hover. Mobile: stacked header, wrapping nav, no hamburger.

### Steps
- Ordered list, no bullets. Display-size accent-soft numerals, serif titles, mute bodies. Sequence is information.

## Do's and Don'ts

### Do:
- **Do** speak as I. Put the published price on the first screen.
- **Do** keep Home / About / Contact as the public nav until real Work exists.
- **Do** mix mute from ink and ground.
- **Do** theme selection, caret, focus rings, and scrollbars from the palette.

### Don't:
- **Don't** revive cloth, stitch, rail, or a visible seam as chrome.
- **Don't** add Work, testimonials, or a likeness of Joe until they exist.
- **Don't** use we, agency, or “the studio” in place of the name.
- **Don't** put a kicker above a heading.
- **Don't** apply the price plate’s leading bar to other containers.
- **Don't** introduce Inter-as-display, Fraunces, Playfair, or a second accent.
