---
version: 0.1
name: Eden Partner Group / KDTW Group
description: Matte, quiet, utilitarian. Black, white, cream and greys. Montserrat. No gradients.
status: draft. Token values marked (working) were used on Kev's boards and icons and are not yet signed off by him.
colors:
  ink: "#171716"        # (working) text, dark mode surface
  paper: "#FFFFFF"      # documents and files
  cream: "#F4EFE6"     # (working) boards, covers, pages
  grey-900: "#2B2B29"   # (working)
  grey-500: "#8A8A86"   # (working) captions, hairlines on dark
  grey-200: "#D9D6CF"   # (working) hairlines on light
  state-done: "#4F6B52"    # (working) muted, state only
  state-problem: "#8C4A3F" # (working) muted, state only
typography:
  family: "Montserrat"
  fallback: "Helvetica Neue, Arial"   # only when Montserrat cannot load
  title: { weight: 700, style: italic }
  header: { weight: 700 }
  body: { weight: 400, lineHeight: 1.5 }
  caption: { weight: 400, size: "smaller than body", color: grey-500 }
spacing:
  unit: 8px
  section: 48px
rounded: { card: 2px, pill: none }
---

# Design guide

Source of truth for taste is `eden-brand.md`. This file is the build sheet: tokens plus rules an agent can check a page against before showing it. Each rule is a check, not a mood.

## Overview

"Johnny Ive meets James Bond." The page recedes so the content can speak. Luxury that does not announce itself: look twice, not once.

## Colors

- Backgrounds are white (documents) or cream (boards, covers). Web may use matte ink as a dark mode.
- Text is ink on light, cream on dark. Greys carry hairlines and captions.
- State colors (done, problem) are muted, appear only on status marks, and never as decoration.
- One accent per page at most, and only if the page has a call to action. Default: none.

## Typography

- Montserrat everywhere, including resumes and internal docs.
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
- **Button (web):** one per view, ink fill with cream text, or hairline outline.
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

- Hex values above are working values; Kev has not supplied official ones.
- No official KDTW Group letterhead or logo file yet.
- Motion rules are undefined. Default: none.

## Credit

Structure borrowed from the DESIGN.md convention (Stitch format) as collected in VoltAgent/awesome-design-md (MIT). Those files are third-party analyses of other brands; none are copied here.
