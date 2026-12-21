---
name: Ameur Kaouane, Portfolio
description: An AI engineer's portfolio drawn as the Paris pneumatic tube post; agent runs routed bureau to bureau, stamped at every hop.
colors:
  petit-bleu-card: "#cfdae6"
  message-form: "#e6edf4"
  postal-ink: "#13213a"
  ink-lift: "#1f3256"
  slate-muted: "#4d5d74"
  ruled-blue: "#9fb0c4"
  cancel-vermilion: "#c8361f"
  vermilion-ink: "#a82a16"
typography:
  stamp:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0.08em"
  label:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"tnum\""
  small:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "\"ss01\""
  lead:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: "34px"
  subtitle:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.05
  title:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "clamp(28px, 3.1vw, 46px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.015em"
  case:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "clamp(44px, 4.4vw, 66px)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "clamp(42px, 5.6vw, 84px)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.025em"
  display:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "clamp(52px, 5vw, 76px)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  address:
    fontFamily: "Zilla Slab, Rockwell, Georgia, serif"
    fontSize: "clamp(24px, 6.4vw, 108px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
rounded:
  none: "0px"
  focus: "2px"
  round: "50%"
spacing:
  ruled-line: "34px"
  gutter: "clamp(20px, 3.4vw, 48px)"
  number-column: "120px"
  column-gap: "24px"
  nav: "60px"
components:
  button-primary:
    backgroundColor: "{colors.postal-ink}"
    textColor: "{colors.message-form}"
    rounded: "{rounded.none}"
    padding: "15px 20px"
  button-primary-hover:
    backgroundColor: "{colors.ink-lift}"
  button-secondary:
    backgroundColor: "{colors.message-form}"
    textColor: "{colors.postal-ink}"
    rounded: "{rounded.none}"
    padding: "15px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.petit-bleu-card}"
  letter-card:
    backgroundColor: "{colors.message-form}"
    textColor: "{colors.postal-ink}"
    rounded: "{rounded.none}"
    padding: "34px 32px 0"
  plate:
    backgroundColor: "{colors.message-form}"
    rounded: "{rounded.none}"
    padding: "18px 20px"
  lang-current:
    backgroundColor: "{colors.postal-ink}"
    textColor: "{colors.message-form}"
    typography: "{typography.label}"
    padding: "5px 10px"
  callout-marker:
    backgroundColor: "{colors.postal-ink}"
    textColor: "{colors.message-form}"
    rounded: "{rounded.round}"
    size: "26px"
  todo-stamp:
    textColor: "{colors.vermilion-ink}"
    typography: "{typography.stamp}"
    padding: "3px 7px"
---

# Design System: Ameur Kaouane, Portfolio

## Overview

**Creative North Star: "Pneumatique"**

The site is the Paris pneumatic tube post. An agent run is a message dropped into the tube, routed bureau to bureau, stamped with the time at every hop, and delivered with its sources. Every surface is cut from that one world: the page is petit-bleu card stock with a faint paper grain, panels are the lighter message form with ruled writing lines, ink is postal navy, and the only warm color is the vermilion of a cancel stamp. Systems are never shown as boxes and arrows; they are tube maps with double-ruled tubes and round bureaux, and the hero map runs live.

Density is editorial and ruled, not airy. Content sits in long horizontal registers separated by hairline rules, each row hung off a 120px number column (N° 01, I., 01) set in typewriter mono. Hierarchy comes from a heavy slab display face against a plain grotesk, and from rule weight (2px ink rule opens a list, 1px blue rule divides rows), never from shadow, gradient or tint.

Motion belongs to the post: capsules that dispatch sharply and arrive softly, stamps that land with a press and print with real ink, a trace receipt that prints a line per hop, cards slid onto the desk. The capsule run on the home map is the site's only perpetual motion. Everything has a reduced-motion state that shows the settled result, not a lesser animation.

**Key Characteristics:**
- Flat paper surfaces, separated by rules; no decorative shadow, no gradient, no rounded card grid.
- Three-face type system: slab display, grotesk body, typewriter mono for every time, number and piece of metadata.
- Vermilion is a stamp, never a theme color; stamps are inked, not vector-clean.
- Diagrams are tube maps drawn in one shared SVG grammar.
- Letter cards are a plain header field for the name over a 34px ruled block; text in the ruled block sits on the lines.

## Colors

A cool, desaturated postal blue paper palette with one hot ink: everything is card, form, navy and rule, until something is stamped.

### Primary
- **Postal Ink** (#13213a): all text, headings, 2px list-opening rules, button borders and filled primary buttons, tube outer walls, capsule body, the active bureau's fill, the current language chip, the availability dot on the letter card. It is the system's structural color.
- **Ink Lift** (#1f3256): the hover state of the filled primary button only.

### Tertiary
- **Cancel Vermilion** (#c8361f): vermilion as a stroke or fill: hop-stamp outlines, the selected bureau's ring, target and passed bureau strokes, the arrival ring, the highlighted call-out marker disc, the contact address underline on hover.
- **Vermilion Ink** (#a82a16): vermilion whenever it carries text (4.9:1 on card, 5.9:1 on form): hop-stamp text, the cancel and TODO stamps (their rings follow the text through currentColor), the active item's number in nav and route, the selected bureau's name, receipt times, the stamp legend, slip links, hovered work-row numbers, dispatch and next/previous titles on hover.

### Neutral
- **Petit-Bleu Card** (#cfdae6): the page ground, nav background, scrollbar track, and the inside of tubes on the page ground (tube interiors take the color of whatever surface they are drawn on).
- **Message Form** (#e6edf4): the lighter sheet. Letter cards, plates holding diagrams, the hover preview, the bureau explanation card, inline code and slips, secondary button fill, and row hover washes (mixed 55 to 60% over transparent).
- **Slate Muted** (#4d5d74): secondary text, metadata, section numbers, captions, map sublabels, inactive nav items.
- **Ruled Blue** (#9fb0c4): every hairline rule, panel border, dashed tear-off line, scrollbar thumb, and (at 60% mix) the ruled writing lines on letter cards.

### Named Rules
**The Stamp Ink Rule.** Vermilion marks only a stamp, the active state, or an arrival. It never fills a surface, never colors body copy, never decorates. If removing it would not lose a piece of state, it should not be there.

**The Legible Vermilion Rule.** Text in vermilion is always Vermilion Ink (#a82a16); Cancel Vermilion (#c8361f) is for strokes, rings and marker discs only.

**The Same-Sheet Tube Rule.** A tube's inner channel is always the color of the sheet beneath it (card on the page, form inside a plate or preview), so the double rule reads as a hollow tube, not a striped line.

## Typography

**Display Font:** Zilla Slab 700 only (with Rockwell, Georgia, serif)
**Body Font:** Schibsted Grotesk (with Helvetica Neue, Arial, sans-serif), stylistic set ss01 on
**Label/Mono Font:** Courier Prime 400/700 (with Courier New, monospace), tabular figures

**Character:** A heavy slab that looks lettered on a postal form, against a plain, sturdy grotesk that does the reading. The typewriter mono is the clerk's hand: it is the voice of time, number, address and status.

### Hierarchy
Twelve steps, defined once as `--t-*` custom properties on `:root`; every font size on the site is one of them. The fluid steps clamp, so there are no per-breakpoint size overrides.
- **Display** (Zilla 700, clamp(52px, 5vw, 76px), 0.92, -0.02em): the name in the hero letter card's header field. Lines reveal through a mask.
- **Headline** (Zilla 700, clamp(42px, 5.6vw, 84px), 0.94, -0.025em): section titles, hung right of the number column.
- **Case** (Zilla 700, clamp(44px, 4.4vw, 66px), 0.96, -0.02em): the case-study title in the dispatch letter card.
- **Address** (Zilla 700, clamp(24px, 6.4vw, 108px), 1, -0.025em): the contact email set as a giant address line.
- **Title** (Zilla 700, clamp(28px, 3.1vw, 46px), 1 to 1.05): work index rows, principles, numbered prose h2s, next/previous.
- **Subtitle** (Zilla 700, 26px, 1.05 to 1.1): experience companies, the bureau explanation card, "also built" items, prose h3.
- **Lead** (21px, on the 34px rule inside letter cards): the positioning and case summary lines, section intros (muted); in Zilla 700 for the brand, map bureau names, tariff terms and call-out names.
- **Body** (Schibsted 400, 18px, 1.55): running text, capped at 56 to 68ch; envelope values.
- **UI** (16px): button labels (600, line height 1), captions, secondary paragraphs in cards and tables, ledger values in mono bold, the cancel's time.
- **Small** (15px): nav and route items, section and row numbers in mono, letter-card role block, facts, tariff values.
- **Label** (Courier 400, 14px, tabular figures): metadata, dates, map sublabels, legend, receipt lines, slips, table heads, plate heads, footer, call-out marker numerals, hop-stamp text (700).
- **Stamp** (Courier 700, 12px, 0.04 to 0.1em, uppercase): the cancel, the TODO stamp, the city on date-stamps, slip reference lines, the letter-card foot, the preview's mono head.

### Named Rules
**The Clerk's Hand Rule.** Every time, date, number, version, address key and N° is set in Courier Prime with tabular figures. Prose never carries a number in the grotesk when it is data.

**The French Typesetting Rule.** French copy gets a non-breaking space before : ; ? ! and inside « » (applied by the shared translation helper, never typed by hand); kerning is on, optical sizing is auto, and prose hangs its punctuation.

**The Ruled Line Rule.** Inside a letter card's ruled block, every line height and vertical gap is the 34px rule (positioning, role, facts, summary), so text always sits on the printed lines. The display name stays in the plain header field above the block, set tight.

## Layout

The page is a 1440px max-width sheet with a fluid gutter of clamp(20px, 3.4vw, 48px). The nav is a 60px sticky bar on the card ground with a single rule beneath it.

The home hero splits two-thirds tube map, one-third letter card (minmax(0, 2fr) / minmax(360px, 1fr)) at full viewport height minus the nav, the two halves divided by a vertical rule. Below it, every section is a register: a 120px number column, a 24px gap, then content. Lists inside sections keep that same first column (work index: 120px / 1.25fr / 1fr / 110px; experience and tariff: 120px / 260px / 1fr; principles: 120px / 5fr / 6fr; also built: 120px / two equal columns). Major registers carry headline-size titles; minor registers (05 stack, 06 also built) step down to title size. Sections are separated by full-width 1px rules; lists open with a 2px ink rule and divide rows with 1px rules.

Case studies open with a dispatch header (5fr plate / 7fr letter card, vertically centred so the plate sizes to its diagram rather than stretching), then a 240px sticky route column beside a 760px prose column whose h2s are numbered 01, 02 in a 56px gutter and open with a 2px ink rule.

**Responsive:**
- **≤1100px:** hero and dispatch stack to one column (letter card first, map second, card capped at 620px); the case route column disappears.
- **≤860px:** nav grows to 100px and wraps its section list to a second, horizontally scrolling row with a fade mask drawn from the ink token, and on scroll-down past 120px the brand row tucks away (translateY(-52px), 350ms soft-out) leaving the numbered strip; it returns on scroll-up; the number column collapses to 30px and every multi-column register becomes a single column; work rows reflow into title / summary / number and year / inline map; diagram plates keep a 700px minimum and scroll sideways instead of shrinking, with a "swipe" cue (Faites glisser / Swipe) shown in ink in the plate head.
- **≤640px:** the hero map switches to its vertical layout, capped at min(58vh, 520px) tall; the legend is hidden; the trace receipt shows two lines and drops its hop column; letter side padding (`--pad`) tightens from 32px to 22px and top padding to 28px; the cancel shrinks to 76px; the bureau explanation card docks to the bottom of the viewport, clear of the bottom safe-area inset.
- **Coarse pointer:** every control reaches a 44px target (nav and language items get 12px vertical padding, the explanation card's close is 44px square, inline links and next/previous get a 44px minimum height).
- **Touch or no hover:** work rows always carry their inline map; hover nudges are disabled.
- **Safe areas:** the page gutters take max(gutter, safe-area inset left/right); the footer and the docked explanation card clear the bottom inset.

### Named Rules
**The Number Column Rule.** Every register on the home page hangs off the same 120px first column, so numbers, dates and Roman numerals line up from section to section down the whole page.

## Elevation & Depth

The system is flat paper. No surface casts a shadow. Depth is conveyed by the sheet hierarchy (form #e6edf4 lying on card #cfdae6), by 1px ruled-blue borders, by a fixed fractal-noise grain laid over everything at 32% opacity (no blend mode), and by motion: plates drift in parallax against the text, and the hover preview floats at a slight -1deg tilt. Stamps sit on top by being rotated, not raised.

### Named Rules
**The Paper Rule.** Separation comes from a lighter sheet or a rule, never a shadow. A new panel is a message form with a 1px ruled-blue border.

## Shapes

Rectangles are square-cornered: cards, plates, buttons, inputs, the language switch and the explanation card all have 0 radius. Roundness belongs to the post's own objects: bureaux are circles (22px radius, 30px with a 1.2px inner ring for a big bureau), call-out markers are 26px discs, the capsule is a 38 by 22 pill with a single form-colored band, and the cancel is a double-ringed circle. Stamps are the one rotated form: the cancel at -12deg, hop stamps at small per-node tilts between about -7 and +7deg, experience date-stamps at -2deg, the TODO stamp at -3deg. Tubes have round caps; the tear-off foot of a letter card is a 1.5px dashed rule. Paper slips (the trace receipt, method examples) have a torn top edge: a 7px zigzag cut in the page color, with no top border.

## Components

### Buttons
Postal form controls: square, ink-bordered, plainly labelled, with a drawn icon.
- **Shape:** square corners (0), 2px Postal Ink border, 15px 20px padding, 16px semibold label, 10px icon gap; 50px minimum height on the hero card.
- **Pair:** the hero card's two actions sit side by side on one row (16px side padding, wrapping only at ≤640px).
- **Primary:** Postal Ink fill, Message Form text. Hover lifts to Ink Lift.
- **Secondary:** Message Form fill, Postal Ink text. Hover drops to Petit-Bleu Card.
- **CV fallback:** while `public/cv-<lang>.pdf` is absent, "M'écrire" / "Write to me" becomes the filled primary and the CV action becomes the secondary: a mailto with a prefilled subject, labelled "CV sur demande" / "CV on request", the same label everywhere the CV appears. The button never points at a missing file.
- **Motion:** hero buttons are magnetic: they lean toward the mouse (22% horizontal, 30% vertical of the offset from centre) on a spring and settle back on leave. Mouse only.
- **Focus:** the global 2px ink outline at 3px offset.

### Navigation
- **Style:** 60px sticky bar on the card ground, 1px rule below. Brand in lead-size (21px) slab bold on the left; numbered sections (label-size mono number, small-size grotesk name) in muted; a bordered mono FR / EN switch.
- **States:** hover and current turn the name to ink; the current item's number turns vermilion and bold. The current language is an ink chip with form text.
- **Mobile (≤860px):** the section list wraps to its own row, scrolls sideways and fades out at the right edge. Scrolling down tucks the brand row up by 52px so only the numbered strip stays; scrolling up brings it back.

### Letter Card (signature container)
The petit-bleu message form, in three parts. Message Form fill, 1px ruled-blue border, square corners, 34px top padding and a side padding held in one variable (32px, 22px at ≤640px) that every full-bleed part reuses.
- **Header field:** plain form, no lines; carries the display name (and the cancel stamp on the hero).
- **Ruled block:** opens 26px below the name and bleeds to the card edges; 34px ruled lines at 60% rule color are printed only here, and the first printed line is the divider from the header field (no separate border). Everything inside sits on the lines.
- **Dispatches (hero):** the card's last three ruled lines link to case studies, one per line: mono N° 001 to 003, the case title in UI-size slab, an arrow; hover turns the title Vermilion Ink and nudges the arrow 4px.
- **Tear-off foot:** a 1.5px dashed rule, then 12px uppercase mono with 0.06em tracking, two items justified apart (on the hero, "Petit bleu · Paris" and the years in production).
Used for the hero identity card and the case-study dispatch.

### Plate
The sheet a diagram is printed on: Message Form fill, 1px ruled-blue border, 18px 20px padding, a mono head line (N° and title, justified apart; at ≤860px it also carries the ink swipe cue while the diagram scrolls sideways). Tubes inside a plate take the form color as their inner channel. Architecture plates drift ±26px in parallax with scroll.

### Tube Map (signature component)
One SVG grammar for every system diagram, live or static.
- **Tubes:** two stacked strokes, a 13px Postal Ink wall and a 7px inner channel in the sheet's color, round caps. Straight when bureaux align, otherwise an S-bend whose tangents follow the map's axis.
- **Bureaux:** form-filled circles with a 2.5px ink stroke; big bureaux add an inner ring. Names in 21px slab bold, sublabels in 13.5px mono muted.
- **States:** hover or focus fills the bureau with card; focus thickens the stroke to 4px; the selected bureau fills with ink, its ring turns vermilion and its name Vermilion Ink; every bureau a capsule is heading to gets a 3.5px vermilion stroke; on case headers, bureaux the capsule has reached or passed get the same stroke.
- **Arrival ring:** when a capsule lands at the answer bureau, a 3px vermilion ring expands from it once (scale 1 to 2.3, fading out over 1.1s). Hidden under reduced motion.
- **Capsule:** an ink pill with a form band, rotated along the tube tangent. On the hero each run fans out: one capsule to the orchestrator, then one per parallel branch, all landing at the answer.
- **Hop stamps:** rounded-rect vermilion outline over a 70% form wash, label-size mono bold uppercase text in Vermilion Ink giving the live Paris time and the hop, tilted per node, inked.
- **Call-out markers:** 26px ink discs with a form numeral at a bureau's upper right; the highlighted one turns vermilion, and its bureau fills ink.
- **Legend:** drawn in the map's own vocabulary (a short tube, a capsule, a stamp outline), never generic glyphs. Hidden at ≤640px.
- **Map head:** mono title and caption; on fine pointers above 860px it also carries the keyboard hint (keys 1 to 7 jump to a section) at the right.
- **Explanation card:** click or Enter on a bureau slides out a Message Form card (420px max, 1px rule border, subtitle-size slab name, mono sublabel, a square bordered close) through a top-down clip reveal over 380ms. It is a labelled region announced politely (aria-live), closes on Escape, and pauses the capsule while open; at ≤640px it docks to the viewport bottom.

### Trace Receipt
Under the hero map, in place of a caption: a torn-edge Message Form slip printed in label-size mono, one line per hop (Paris time in Vermilion Ink, hop name in muted uppercase, the bureau's explanation in ink, ellipsized). It shows five lines (two at ≤640px, without the hop column), top-aligned, each new line printing in from the left (420ms clip reveal rising 6px). It never loads empty: on load it is seeded with the previous run's full trace in muted ink, which does not animate.

### Work Index and Hover Preview
Rows are ruled registers. On hover or focus a row washes with form, its N° turns Vermilion Ink, the title nudges 10px right, and a 2px ink rule draws along the row's foot from the left (0.5s in, 0.22s out). On desktop pointers, a 380px Message Form card with the project's own tube map follows the cursor on a spring (no spring under reduced motion), entering at -2deg and settling at -1deg; it flips to the left of the cursor near the viewport edge. Moving to another project redraws the preview: content swaps in from 40% opacity, tubes draw in (650ms, 50ms stagger) and bureaux pop. On touch or under 860px the map is printed inline in each row instead.

### Slips
Method examples are torn-edge dispatch slips: Message Form, 1px rule border with no top border, label-size mono at 1.6 line height. A stamp-size uppercase reference line reads "Exemple · N° 00x" on the left and links to that case in Vermilion Ink on the right.

### Tariff
The stack section is a tariff table: a 2px ink rule opens it, each category is a register row (slab term in the 260px column), and its tools fill an auto grid of 190px-minimum cells, each underlined with a dotted rule (two columns at ≤860px).

### Stamps
- **Ink:** every stamp prints through one shared SVG filter (`#ink`, defined once in the layout): fractal turbulence displaces the edges so they bleed, and a low-frequency mottling mask makes the pressure uneven. Hop stamps, the cancel, the TODO stamp and experience date-stamps use it.
- **Cancel:** a 104px (76px at ≤640px) double-ringed circle in Vermilion Ink with currentColor rings (2.5px outer, 1px inner at 5px inset), rotated -12deg, PARIS / live time / date in mono bold.
- **Date-stamp:** experience dates in a 1.5px ink rectangle, label-size mono, rotated -2deg, sized to its content and aligned to the row's top, with the city beneath in stamp-size tracked caps.
- **TODO stamp:** a missing fact (a value containing TODO in content) renders as "À compléter" / "To fill in": 12px mono bold uppercase, 0.08em tracking, Vermilion Ink text in a 2px currentColor border, rotated -3deg. Numbers are never invented to fill the gap.

### Call-out List
Ruled rows (34px marker / 190px name in 19px slab / reason) that answer "why is this tool here" for each numbered bureau. Pointing at or focusing a row washes it with form and lights its bureau and marker on the plate.

### Motion grammar
- **Capsule:** dispatch sharp, arrive soft (cubic-bezier(0.7, 0, 0.15, 1) as the tube ease; the live capsules use 1 - (1 - x)^3.4 arrival, 1050ms per tube, 650ms dwell in each bureau, 260ms stagger between parallel branches, and the finished run rests 2600ms before the next fan-out). Pauses off screen, in a hidden tab, and while an explanation card is open.
- **Arrival:** the answer bureau rings once per capsule landing (1.1s); each landing stamps its bureau and prints a receipt line.
- **Stamp press:** 320ms, scale 1.4 to 0.97 to 1 with a fade in.
- **Scroll cues:** only once a script has added `motion` to the root (never under reduced motion or for automated browsers; anything already above the fold shows at once): section headings rise out of a mask, stamps press in from 1.35 scale, work rows rise 22px with a stagger capped at three steps (270ms).
- **Headline reveal:** each display line rises from 105% below inside its own mask, 800ms on the soft-out ease (cubic-bezier(0.16, 1, 0.3, 1)), the second line 90ms later.
- **Case header:** tubes draw in (1s, 70ms stagger), bureaux arrive (450ms, back-out); above 1100px the header pins for 55% of a viewport and the scroll carries a capsule along the case route, ringing each bureau.
- **Bureau proximity:** bureaux within 170 units of the mouse scale up to 12%.
- **Nav tuck (≤860px):** brand row slides up 52px over 350ms on the soft-out ease when scrolling down.
- **Page arrival:** each route slides up 18px over 550ms like a card set on a desk; the animation fills backwards only, so no transform remains to re-anchor fixed children.
- **Smooth scroll:** Lenis at 1.05s on its own frame loop (autoRaf); GSAP and ScrollTrigger load only on case-study routes, where they drive the header pin and plate parallax.
- **Reduced motion:** every animation and transition collapses to near zero; the hero map shows every bureau already stamped with no capsule; case headers show the settled map with no pin; parallax, magnetism and smooth scroll are off.

## Do's and Don'ts

### Do:
- **Do** draw every system, flow or architecture as a tube map: double-ruled tubes, round bureaux, mono sublabels.
- **Do** set every time, date, number and N° in Courier Prime with tabular figures.
- **Do** hang new home-page registers off the 120px number column with a 24px gap, opening lists with a 2px ink rule and dividing rows with 1px ruled-blue rules.
- **Do** keep letter-card body text on the 34px ruled lines, and keep the display name in the plain header field above them.
- **Do** turn an action whose file is missing into a request (mailto) rather than a dead link.
- **Do** set vermilion text in Vermilion Ink (#a82a16) and keep Cancel Vermilion (#c8361f) for strokes and rings.
- **Do** print stamps through the shared `#ink` filter.
- **Do** render missing facts as the vermilion TODO stamp ("À compléter" / "To fill in"), never as a placeholder number.
- **Do** give every motion a settled reduced-motion state that shows the end result.
- **Do** match a tube's inner channel to the sheet it sits on.

### Don't:
- **Don't** use vermilion (#c8361f) for anything but a stamp, an active state or an arrival.
- **Don't** add drop shadows, gradients or rounded card grids; panels are flat message forms with a 1px rule.
- **Don't** round rectangular containers or buttons; roundness is reserved for bureaux, markers, the capsule and the cancel.
- **Don't** use generic icon glyphs; icons are drawn at a single 1.75 stroke on a 16px grid, and legends use the map's own pieces.
- **Don't** add a second perpetual animation; the hero capsule run is the only loop.
- **Don't** hide content behind a scroll cue unless the motion gate is on; content is visible by default.
- **Don't** shrink diagrams below legibility on small screens; keep a 700px minimum and scroll the plate sideways.
