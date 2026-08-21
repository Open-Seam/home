---
target: Home
total_score: 18
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 4
p2_count: 1
timestamp: 2026-08-21T22-44-38Z
slug: src-pages-index-astro
---
# Critique: Home (`src/pages/index.astro`)

Method: dual-agent (A: 01a02678-defb-78f3-9160-833b40f020aa · B: 01a02678-defb-78f3-9160-83468597ca3d)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | Contact submit becomes “Sending…” with no live region; success/fail lives on Formsubmit. |
| 2 | Match System / Real World | 2 | “Walk in or call” is the first step; the only published channels are the form and email. |
| 3 | User Control and Freedom | 3 | Mailto sits beside the primary action; submit then disables the button and can leave the Owner on a third-party page. |
| 4 | Consistency and Standards | 2 | “One flat price $1,500” vs “to $4,000.” Step 1 vs “Tell me about your site.” Form option “Website rebuild” vs Rebuild. |
| 5 | Error Prevention | 2 | Required fields exist; `_captcha=false`, no return URL, Phone unlabeled, $1,500 / $4,000 pair sets two expectations. |
| 6 | Recognition Rather Than Recall | 2 | The plate and steps are on-screen. Home never says what Open Seam is. Care and $4,000 must be held in memory against the plate. |
| 7 | Flexibility and Efficiency | n/a | Persuade / first contact: one job, one path. |
| 8 | Aesthetic and Minimalist Design | 2 | Hero is disciplined. Care is a second product. FAQs retell the hero. |
| 9 | Error Recovery | 1 | Invalid fields get a border and no text. Send failure is Formsubmit or a stuck Sending…. |
| 10 | Help and Documentation | 2 | FAQs name real fears (domain, Facebook, monthly) but duplicate the first screen and sit after the plan grid. |
| **Total** | | **18/36** | **Acceptable (50%)** |

## Design Specificity Verdict

**LLM assessment:** Home is a competent category-standard studio landing with an Open Seam deal pasted into it. That is what this project chose (canon, played straight). The first screen does the authored work: I-voice, the sentence, the $1,500 plate, three true steps, no fake Work. Swap the wordmark and the number and the interior would not resist. About is the only page that sounds like a person who rebuilds shops and plants. Home sells a transaction in a rented interior.

**Deterministic scan:** CLI `detect.mjs` on the four markup files exited 0 — empty JSON, 0 findings (it does not read CSS). Overlay injection in an isolated Chrome session against `http://127.0.0.1:4001/` found 3 (Home), 2 (About), 3 (Contact): `side-tab` on `aside.price-plate`, `cream-palette` on `body`, `low-contrast` on primary `.btn` (~3.7:1, `#f7f6f3` on `#2881e0`), and `clipped-overflow-container` on `div.frame` (Contact). **False positives:** side-tab (Plate Bar Rule — approved comp), cream (Desk Ground `#eceae6` from the same comp), clip (honeypot `.hp`). **Real detector hit the LLM also named:** primary-button contrast.

**Visual overlays:** Injection succeeded in Assessment B’s isolated Chrome (live-server `:8400`, `detect.js`, overlays in DOM). That browser was closed. No [Human] tab remains for you. No reliable user-visible overlay is available in this session.

## Overall Impression

The fold does the job the brief asked: deal, number, next step. Then the page spends the trust it just earned. The single biggest opportunity is to let the Owner leave with one number and one action — not a second price, a three-tier Care catalog, and a first step they cannot take.

## What's Working

- The first desktop screen is the deal: headline, $1,500 plate, three numbered steps, Tell me about your site plus mailto. No invented Work or phone.
- Voice holds as I. About (stock photo, three boxes, welder / cleaning) is the writing that could not be swapped for another studio.
- Craft is consistent: ground / ink / one blue, skip link, `aria-current`, reduced-motion on the plate.

## Priority Issues

**[P1] Two display prices.** Hero plate: “One flat price / $1,500.” Band `#price`: $1,500 beside “to $4,000” at the same size. For an Owner testing whether $1,500 is real, that reads as bait even when the copy is honest.
- **Why it matters:** The plate is the yes/no. A twin numeral undoes it.
- **Fix:** Keep $1,500 as the only display number. One mute sentence for catalogues, quoted then fixed, up to $4,000.
- **Suggested command:** `/impeccable distill` or `/impeccable clarify`

**[P1] “Walk in or call” is a dead first step.** Lede, step 1, FAQ 1, and Contact meta all name a channel this site does not publish.
- **Why it matters:** Jordan looks for a pin or a number and finds a form. Riley clicks the step and nothing happens.
- **Fix:** Step 1 title = the action you offer (“Tell me what the business does”). Email or the form is enough. Do not invent a phone.
- **Suggested command:** `/impeccable clarify`

**[P1] Care is a second product on a Persuade page.** The sentence “Then, if you want it” is right. Three columns (Care / Growth / Partner, Most common, search check-up, priority) are a SaaS pricing page before they have a site.
- **Why it matters:** Care is after a Rebuild, not why they came. The Owner smells a retainer.
- **Fix:** Home: one line, $99/mo, hosting and two changes, first month included, cancel any month. Move Growth/Partner off this page.
- **Suggested command:** `/impeccable distill`

**[P1] Contact has no owned end state.** Posts to Formsubmit, captcha off, no `_next`, status is not a live region, button sticks on Sending….
- **Why it matters:** The only conversion can vanish off-site or hang.
- **Fix:** `_next` back to Contact with “I have the message; I reply Monday–Friday.” `aria-live` on status; re-enable on failure; mark Phone optional.
- **Suggested command:** `/impeccable harden`

**[P2] Peak-end and mobile order.** Last thing on Home is FAQ 7, not the primary button. On small screens both CTAs sit above the $1,500 plate. Primary fill ~3.7:1.
- **Why it matters:** Casey can tap before seeing the number. They leave with maintenance questions, not the deal.
- **Fix:** Plate between lede and actions on small screens; repeat Tell me about your site after the FAQs; darken the button fill to AA.
- **Suggested command:** `/impeccable adapt` then `/impeccable layout`

## Persona Red Flags

**Jordan (first-timer):** Never learns what Open Seam means (that sentence is the About lede). Rebuild is undefined except by inference. Step 1 tells them to walk in. About h1 repeats the wordmark instead of “Joe, one person.”

**Casey (distracted mobile):** Full-width primary, then a long mailto, then the plate. Price — the memorable object — is below the ask. Care becomes three stacked contracts. Send lives on another origin.

**Riley (stress tester):** Submits Contact with captcha off and no success page. Invalid fields: red border, no text. Reads One flat price then to $4,000. Clicks Walk in or call; nothing.

**Owner (outdated site or Facebook, $1,500, allergic to agency theater):** The plate is the yes/no. They do not need Growth $199 before they have a site. Two big numerals under “The number does not change” is the move they have been sold before. Facebook is FAQ 5, after the subscription grid.

## Minor Observations

- About “VB” tile is an empty avatar. Allowed; a name in the h1 would do more.
- Step titles are h2s after an sr-only h2 — outline noise.
- Phone unlabeled optional; “How can I help?” vs placeholder “What the business does is enough.”
- Footer email ~3.3:1. Nav targets under 44px. Honeypot not `aria-hidden`.

## Questions to Consider

- If the Owner is allowed to remember only one number, why does $4,000 share a stage with $1,500?
- Why is the first step Walk in or call when the buttons are a form and an email?
- Care is after a Rebuild — so why is Home a three-tier pricing page before they have written?
- If you cut everything below the steps, put the plate above the buttons on mobile, and end with one Tell me about your site — does anyone miss Growth?
