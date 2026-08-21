---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/about.astro","src/pages/contact.astro","src/layouts/Base.astro"]
---

# Home

Mode: Persuade. Audience: an Owner deciding whether to start a Rebuild. Job: understand the deal (finished site before they pay, published price, still their business, Care optional) and email or use the form. Proof is the offer. No Work until real Work exists.

Direction: category-standard independent-studio landing. Memorable moment: the split hero — the sentence, then the $1,500 plate, then three true steps.

Approved comp: `.impeccable/mocks/home-a.webp` (copy of the canon decision comp). Comp-led.

Do not literalize from the comp: “Independent web studio”, “No retainers”, “Modern, fast”, invented copyright lines, or any Work. Use PRODUCT.md / `src/data/site.ts` copy.

## Sampled from the approved comp (1280×720)

| Role | Hex | Notes |
|---|---|---|
| Ground | `#eceae6` | Interior page field |
| Ink | `#181b1e` | Headline and body |
| Accent | `#2881e0` | Primary button fill (interior, not the antialiased edge) |
| Accent soft | `#69abf0` | Step numerals |
| Plate | `#f7f6f3` | Price card, slightly lighter than ground |
| Hairline | `color-mix(in srgb, #181b1e 14%, transparent)` | Header/footer rules |

## Inventory

| Ingredient | Medium |
|---|---|
| Page ground | CSS `#eceae6` |
| Header, nav, wordmark | HTML/CSS. Wordmark is Source Serif 4, not a logo raster |
| Hero headline | HTML/CSS, Source Serif 4, ~4.5–5.5rem, max 6rem |
| Lede | HTML/CSS, Libre Franklin |
| Primary CTA | HTML `<a>`, filled `#2881e0`, white type, ~6–8px radius |
| Ghost CTA | HTML `<a>`, 1px ink/accent hairline |
| Price plate | HTML/CSS. White plate, 6px blue leading bar (comp overrides the craft-floor border-left habit) |
| Three steps | HTML/CSS, sequence is information, large accent numerals |
| Care, $4,000, FAQs | HTML/CSS below the fold, same grammar, quieter |
| About portrait | Initials in type. No generated likeness |
| Contact form | HTML form → formsubmit.co |
| Photography | Accepted omission. No invented site screenshots |
| Favicon | SVG in the new palette, no seam |

Corners: 6–8px on controls and the plate. No cards-of-cards. Hairlines, not shadows, except a soft offset under the plate if the comp’s edge needs it.

Type: Source Serif 4 (display, high optical size, semi-bold) + Libre Franklin (UI, body, nav tracked small caps). Compression: the headline is a display serif with moderate contrast, not a condensed gothic.

Nav: Home, About, Contact. No Work.

Unresolved: real Work when it exists; no phone to publish.
