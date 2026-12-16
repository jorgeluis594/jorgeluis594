---
name: JLGC TEXT
description: A GitHub profile broadcast as a teletext service, numbered pages of block-mosaic type on a black screen.
colors:
  broadcast-black: "#000000"
  signal-white: "#f2f2f2"
  headline-yellow: "#ffe21a"
  live-cyan: "#2bd3f3"
  status-green: "#38e05a"
  alarm-red: "#ff4034"
  fastext-blue: "#2443ff"
  coordinator-magenta: "#ff4cf0"
typography:
  display:
    fontFamily: "Bedstead, monospace"
    fontSize: "120px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  headline:
    fontFamily: "Bedstead, monospace"
    fontSize: "80px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  figure:
    fontFamily: "Bedstead, monospace"
    fontSize: "80px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  body:
    fontFamily: "Bedstead, monospace"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  label:
    fontFamily: "Bedstead, monospace"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
rounded:
  none: "0px"
spacing:
  cell-width: "30px"
  row-height: "40px"
  half-cell: "15px"
  plate-margin: "30px"
  plate-width: "1260px"
  content-width: "1200px"
components:
  header-row:
    backgroundColor: "{colors.broadcast-black}"
    textColor: "{colors.signal-white}"
    typography: "{typography.label}"
    height: "40px"
  inverse-badge-status:
    backgroundColor: "{colors.status-green}"
    textColor: "{colors.broadcast-black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "40px"
  inverse-badge-coordinator:
    backgroundColor: "{colors.coordinator-magenta}"
    textColor: "{colors.broadcast-black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "40px"
  inverse-badge-founder:
    backgroundColor: "{colors.headline-yellow}"
    textColor: "{colors.broadcast-black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "40px"
  fastext-bar:
    backgroundColor: "{colors.fastext-blue}"
    textColor: "{colors.broadcast-black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "40px"
    width: "1200px"
  index-row:
    backgroundColor: "{colors.broadcast-black}"
    textColor: "{colors.signal-white}"
    typography: "{typography.body}"
    height: "40px"
  mosaic-bar-before:
    backgroundColor: "{colors.alarm-red}"
    height: "18px"
  mosaic-bar-after:
    backgroundColor: "{colors.live-cyan}"
    height: "18px"
  screenshot-frame:
    backgroundColor: "{colors.broadcast-black}"
    textColor: "{colors.live-cyan}"
    rounded: "{rounded.none}"
    width: "1200px"
---

# Design System: JLGC TEXT

## Overview

**Creative North Star: "The Teletext Service"**

The profile is a broadcast teletext magazine called JLGC TEXT. Every visual is a numbered page (P100 index, P200 Yoyos, P201 orders, P300 factory, P301 flow, P302 cost, P400 Kogoz) shown on a flat black screen in the eight broadcast colours, set in the Bedstead teletext face rasterised into block-mosaic cells. Hierarchy comes from colour and cell multiples, never from boxes, shadows or rounded cards. The register is a service you look things up in: dense, flat, numbered, factual.

The medium dictates the split. GitHub-flavoured Markdown carries no CSS, so every visual decision lives in committed raster plates (`assets/pNNN.png`, rendered from `build/tt.html` with layouts in `build/content.js`). Prose stays plain Markdown between the plates: link rows, paragraphs, bullet lists. The plates are the screen; the Markdown is the reader's notes beside it. Each plate carries alt text that reads its whole content, page number first.

Real product evidence enters the screen as a framed picture-in-page (P201 shows the Yoyos web app untouched inside a cyan frame), not redrawn in teletext.

**Key Characteristics:**
- Numbered pages, each opening with a header row: page number and service name (P100 adds the date at the right).
- Eight saturated broadcast colours on pure black; no grey, no gradients, no tints.
- One face (Bedstead) at whole-cell multiples: single, double-height, double, triple.
- A 42 by N cell grid: 30 by 40 px cells, 1-column margins, 40 content columns.
- Inverse badges (black text on a colour field) for state and actors; a blue fastext bar for navigation.
- Faint scanlines over the whole plate, except over embedded screenshots.

## Colors

Eight broadcast colours on a black screen, each assigned a fixed job; the palette has no grey and no intermediate tones.

### Primary
- **Headline Yellow** (`headline-yellow`): titles and the service name in every header row, the name's first line, page names in the index, section names on header plates, the founder's own step (I CONFIRM + MERGE), the formula line, and the `>` / `<>` connectors between before/after and author/reviewer.

### Secondary
- **Live Cyan** (`live-cyan`): live figures and data. The date field, the surname, index page numbers, after-values and after-bars on P302, column headers on P301, and annotation lines under a stage. Also the 4 px frame around embedded screenshots and the 0.12-row rule under the P100 header.

### Tertiary
- **Status Green** (`status-green`): positive state only. OPEN TO FULL-TIME ROLES, ALL GREEN, the FACTORY title.
- **Alarm Red** (`alarm-red`): before-values and before-bars on P302, rejection and escalation labels on P301 (REJECTED, 3 ROUNDS).
- **Coordinator Magenta** (`coordinator-magenta`): reserved for the coordinator agent and its host (COORDINATOR badge, "in Orca").
- **Fastext Blue** (`fastext-blue`): the fastext navigation bar ground only.

### Neutral
- **Broadcast Black** (`broadcast-black`): the screen, and the text colour inside every inverse badge.
- **Signal White** (`signal-white`): body copy, page numbers in header rows (P100, P201), labels, author/reviewer names, the TODOIST TASK badge ground.

### Named Rules
**The Eight Colour Rule.** A plate uses only the eight palette values plus the scanline overlay. No grey, no tint, no gradient, no opacity on content; the only darker tones in a shipped plate are the scanlines. Embedded screenshots keep their own colours.

**The Colour Is The Job Rule.** Colours mean the same thing on every page: yellow titles, cyan live data, green good state, red before or rejected, magenta the coordinator, blue navigation. A new page reuses those meanings rather than choosing colours for variety.

## Typography

**Display Font:** Bedstead (teletext SAA5050 revival, `build/fonts/bedstead.otf`)
**Body Font:** Bedstead
**Label/Mono Font:** Bedstead

**Character:** One teletext face for everything, sampled into a 6 by 10 pixel bitmap per character and painted as blocks (5 px wide, 4 px tall per bitmap pixel, so one character fills one 30 by 40 px cell). Enlarged sizes paint each bitmap pixel as a separate block with a 1 px gap, which is what gives titles their mosaic texture.

### Hierarchy
- **Display** (triple, 3x3 cells, 90 by 120 px per character): the name's first line on P100 and short section titles (10 characters or fewer) on header plates.
- **Headline** (double, 2x2 cells, 60 by 80 px): the surname, INDEX, section titles longer than 10 characters, and after-values on P302.
- **Figure** (double-height, 1x2 cells, 30 by 80 px): before-values on P302 and the formula line; the tall, narrow companion to a Headline figure.
- **Body** (single, 30 by 40 px): pitch lines, descriptions, index descriptions, formula gloss. Mixed case.
- **Label** (single, 30 by 40 px): header rows, column headers, badge text, stage names. Upper case.

### Named Rules
**The Whole Cell Rule.** Type sizes are whole-cell multiples of the 30 by 40 px cell: single, double-height, double, triple. Nothing is scaled freely, and no other face appears on a plate.

**The Case Carries Rank Rule.** Upper case for names, labels and titles; mixed case for sentences. Rank comes from case, colour and cell multiple, never from weight (the face has one weight).

## Layout

The plate is a teletext screen 42 columns wide at 30 px per column (1260 px), with one blank column each side, leaving 40 content columns (1200 px). Rows are 40 px; plate heights vary by page (header plates 6 or 7 rows, content pages 22 to 25 rows). Text starts at column 1; right-hand fields are right-aligned to column 41.

Every page opens with the header row on row 1: white page number at column 1, yellow service name or page title at column 6, and on P100 only a right-hand date field; other plates leave the right side empty. Content follows from row 2 or 3 down. Multi-column pages align on fixed columns: the index runs number at column 1, name at 5, description at 13; P301 runs stage at 1, author at 13, connector at 25, reviewer at 28; P302 runs two scoreboard columns at 1 and 22.

In the README each plate is an `<img>` at `width="100%"`, stacked with no gap control; the Markdown between plates handles reading rhythm. A bold link row sits directly under P100; anchors (`<a name>`) before section plates make the link row and fastext targets work. The same black plates serve light and dark GitHub themes.

### Named Rules
**The Forty Column Rule.** Content lives in 40 columns between 1-column margins. A new plate is 1260 px wide and lays text on the column grid.

## Elevation & Depth

Flat. There are no shadows, layers or raised surfaces. The only depth cue is the scanline overlay: a 1 px black line at 18% opacity every 4 px across the whole plate, painted after content and under embedded screenshots, which are redrawn on top so product evidence stays crisp.

### Named Rules
**The Flat Screen Rule.** Depth is never simulated. Emphasis comes from inverse colour fields, not lift.

## Shapes

Every shape is a rectangle on the cell grid with square corners (0 px). Fields are whole cells (inverse badges, fastext keys); mosaic bars are half cells (15 by 20 px blocks with a 2 px gap). Hairline rules are thin full-width colour fields (the 0.12-row cyan rule on P100). Screenshots are framed by a 4 px square cyan stroke, never rounded or masked.

## Components

### Header Row
Opens every plate. White page number (P100, P201...) at column 1, yellow service name JLGC TEXT or the page title at column 6, on P100 a cyan date at the right. On P100 a cyan rule underlines it.

### Inverse Badge
A coloured cell field with black Label text, padded with one space each side. Green for positive state (OPEN TO FULL-TIME ROLES, ALL GREEN), magenta for the coordinator, white for an input (TODOIST TASK), yellow for the founder's own action. Badges sit on one row; a full-width green field announces availability on P100.

### Fastext Bar
The last row of P100: a full-width blue field with white `<<` at column 1, then four inverse keys (red YOYOS, green FACTORY, yellow KOGOZ, cyan LINKEDIN) separated by blue. Keys mirror the Markdown link row directly below, which carries the real links.

### Index Row
A cyan three-digit page number, a yellow upper-case page name, a white mixed-case description, on fixed columns 1, 5 and 13, rows spaced 1.4 rows apart.

### Section Header Plate
A short plate (6 or 7 rows) before each Markdown section: header row, the section title in Display (or Headline if longer than 10 characters) in the section's colour, and one white Body sentence.

### Before/After Scoreboard (signature)
Per measure: a white Label, a red Figure before-value, a yellow `>`, a cyan Headline after-value; under them a red mosaic bar at full 18-cell length and a cyan bar scaled to the after/before ratio. A key (BEFORE red, AFTER cyan, each with a one-cell swatch) explains the bars.

### Picture-in-Page
A real product screenshot placed on the grid at column 1, 40 columns wide, framed with the 4 px cyan stroke, under a header row naming what it shows. It is not scanlined and not recoloured.

## Do's and Don'ts

### Do:
- **Do** open every plate with the header row: white page number at column 1, yellow name at column 6.
- **Do** give every new section a page number in the service's numbering (hundreds for sections, units for sub-pages) and an alt text that starts with that number and reads the whole plate.
- **Do** keep colours to their jobs: yellow titles, cyan live figures, green good state, red before or rejected, magenta the coordinator, blue the fastext bar.
- **Do** put product evidence in as a framed picture-in-page, unaltered, under its own header row.
- **Do** keep prose, lists and real links in Markdown between plates; a plate's navigation keys are mirrored by a Markdown link row.

### Don't:
- **Don't** introduce grey, tints, gradients, or any colour outside the eight broadcast values.
- **Don't** use rounded cards, shadows, outlines around text blocks, or any face other than Bedstead on a plate.
- **Don't** scale type to arbitrary sizes; use single, double-height, double or triple cells.
- **Don't** render the profile's visuals as HTML or CSS in the README; GitHub strips it, and the plates are the design.
