---
version: 0.1
name: Eden Partner Group / KDTW Group
description: Matte, quiet, utilitarian. Neutrals first, one earthy accent. Montserrat with Norwester accents. No gradients.
status: draft. Core palette confirmed from Kev's Canva screenshot and edenexec.com. Values marked (working) or derived are mine.
colors:
  # Canva brand palette (Kev's screenshot, 21 Dec 2026), confirmed as past use
  black: "#040606"
  charcoal: "#2a2a2a"
  cream: "#f1efe7"      # also edenexec.com page background
  oxblood: "#823030"    # edenexec.com text and primary button use #8b4141, a close cousin
  forest: "#27452c"
  sage: "#6b8970"
  sand: "#ceb290"
  white: "#ffffff"      # text on dark photography
  # derived (working): hairlines and captions
  grey-500: "#8a8a86"
  grey-200: "#d9d6cf"
typography:
  family: "Montserrat"
  fallback: "Helvetica Neue, Arial"   # only when Montserrat cannot load
  accent: "Norwester"                 # condensed all-caps display, short accents only; fall back to Montserrat 700 uppercase
  title: { weight: 700, style: italic }
  header: { weight: 700 }
  body: { weight: 400, lineHeight: 1.5 }
  caption: { weight: 400, size: "smaller than body", color: grey-500 }
spacing:
  unit: 8px
  section: 48px
rounded: { button: 10px, card: 2px }
---

# Design guide

Source of truth for taste is `eden-brand.md`. This file is the build sheet: tokens plus rules an agent can check a page against before showing it. Each rule is a check, not a mood.

## Overview

"Johnny Ive meets James Bond." The page recedes so the content can speak. Luxury that does not announce itself: look twice, not once.

## Colors

- Neutrals lead: cream `#f1efe7`, charcoal `#2a2a2a`, black `#040606`, white. Cream is the default page background; black or charcoal is the matte dark mode.
- Accents are earthy and muted: oxblood, forest, sage, sand. Use at most one per page, for a headline, rule, button or tile, never as a large fill with another accent beside it.
- On dark photography, text is white or cream.
- State marks (done, problem) use forest and oxblood.
- No gradients, no brights, no purple.

## Typography

- Montserrat everywhere, including resumes and internal docs. edenexec.com: headings 600 weight, ALL CAPS, large; body 400 with slight tracking; nav and buttons uppercase.
- **Norwester** is the accent face (Kev, 21 Dec 2026): cover titles, section labels, wordmarks. All caps, never body text, one use per page. Single weight (regular), Latin only. Files and license in `employees/_shared/fonts/norwester/` (SIL Open Font License 1.1, copyright Jamie Wilson, free for commercial use; do not rename a modified copy).
- Italic for the quiet line ("Growing is hard. Hire wisely.").
- Bold headers, bold italic document title under EDEN PARTNER GROUP.
- Hierarchy comes from weight and size, never from color.
- Avoid weights between regular and bold unless a table needs them.

## Layout

- White space is the main design element. Key sections are 3 to 4 lines; any section over 3 bullets is too long.
- Data goes in tables or graphs. Break divisible sections onto new pages. Add a cover or summary for larger documents.
- Client name comes before Eden's, always.

## Depth and shape

- Flat. No gradients, no glow, no heavy shadows. A single soft shadow is allowed on photography only.
- Corners square or near-square. Hairline rules instead of boxes.

## Components

- **Header:** EDEN PARTNER GROUP (or KDTW GROUP for home and family work), title beneath.
- **Footer:** edenpartnergroup.com and EDEN PARTNER GROUP (no website for KDTW Group).
- **Table:** hairline rules, bold header row, no zebra fills.
- **Button (web):** uppercase, 10px radius. Outline (white hairline on dark photo) is the default; one filled oxblood button per view at most.
- **Section edge (web):** a shallow chevron cut between a dark hero and the white section below.
- **Hero (web):** full-bleed misty forest photograph under a dark overlay, big uppercase headline left, short statement right, four outline buttons along the bottom.
- **Board tile:** image, one-line caption, source credit.

## Do and don't

- Do lead with the result, then the support.
- Do pick the simpler, quieter option.
- Do mark any figure you could not source as UNVERIFIED.
- Don't use emoji, neon, stock-purple gradients or decorative flourishes.
- Don't build a client-facing document from plain HTML or in Arial.
- Don't invent a color. If it is not a token above, ask.

## Responsive behavior (web and artifacts)

- Phone width first: 16px side gutter, no horizontal scroll, touch targets at least 44px.
- Collapse columns to one; tables scroll inside their own container.
- Light and dark must both render. Dark is matte ink, not pure black.

## Check before showing (agent prompt guide)

1. Only token colors? No gradients? No emoji?
2. Montserrat, with the fallback only if it cannot load?
3. Result first, three bullets or fewer per section?
4. Right org (`eden` for recruiting, `kdtw` for home and family)?
5. Documents: `npm run doc -- <file.md>` passes, or each warning is justified.
6. Boards and pages: view it at phone width and in dark mode.

## Known gaps

- The Canva palette has seven colors; Kev has not said which are primary versus accent. Assumed: neutrals primary, the rest accent.
- Resolved 21 Dec 2026: Kev approved oxblood, forest, sage and sand as accents; eden-brand.md updated.
- Norwester is not on Google Fonts. The free build in the repo is the 2013 original, regular weight only. A paid redraw, Norwester Pro, exists (about $20, Gumroad); Kev (21 Dec 2026): the logo uses Canva's Norwester and he never paid, so the free build here is the match (not byte-checked against Canva's copy).
- No official KDTW Group letterhead or logo file yet.
- Motion rules are undefined. Default: none.

## Credit

Structure borrowed from the DESIGN.md convention (Stitch format) as collected in VoltAgent/awesome-design-md (MIT). Those files are third-party analyses of other brands; none are copied here.
