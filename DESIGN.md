---
name: RugbyPhase
description: A rugby session planner drawn as telemetry — a block's height is its minutes, its band is its load.
colors:
  ground: "#0a0d0c"
  ground-raised: "#0f1413"
  panel: "#131a18"
  panel-hi: "#18201e"
  ink: "#e6ece9"
  ink-2: "#9fb0aa"
  ink-3: "#7b8d87"
  ink-note: "#bccac5"
  rule: "rgba(128, 162, 152, 0.24)"
  rule-strong: "rgba(128, 162, 152, 0.42)"
  grid-minor: "rgba(128, 162, 152, 0.13)"
  grid-major: "rgba(128, 162, 152, 0.3)"
  load-low: "#3a76b8"
  load-mod: "#d9a428"
  load-high: "#e3562b"
  load-low-field: "rgba(58, 118, 184, 0.17)"
  load-mod-field: "rgba(217, 164, 40, 0.15)"
  load-high-field: "rgba(227, 86, 43, 0.15)"
  load-low-mark: "#7fb2e6"
  load-mod-mark: "#e8bf5e"
  load-high-mark: "#ff8a63"
  signal: "#4fd6c1"
  signal-dim: "rgba(79, 214, 193, 0.24)"
  signal-field: "rgba(79, 214, 193, 0.1)"
  alert: "#ff6b4a"
  on-signal: "#05110e"
  paper: "#f1efe7"
  paper-raised: "#f7f6f1"
  paper-ink: "#121c1a"
  paper-ink-2: "#4c5b56"
  paper-rule: "rgba(18, 28, 26, 0.16)"
  paper-rule-strong: "rgba(18, 28, 26, 0.34)"
  paper-load-low: "#2c5f96"
  paper-load-mod: "#9a7005"
  paper-load-high: "#bd3f16"
typography:
  display:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(28px, 4.4vw, 42px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "normal"
  body:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Barlow Condensed, Archivo Variable, ui-sans-serif, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.1em"
  figure:
    fontFamily: "Martian Mono Variable, ui-monospace, SFMono-Regular, monospace"
    fontSize: "10.5px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.02em"
    fontFeature: "tnum 1"
rounded:
  none: "0"
spacing:
  s-1: "2px"
  s-2: "4px"
  s-3: "8px"
  s-4: "12px"
  s-5: "16px"
  s-6: "24px"
  s-7: "32px"
  s-8: "48px"
  s-9: "64px"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "30px"
  button-hover:
    backgroundColor: "{colors.panel-hi}"
    textColor: "{colors.ink}"
  button-signal:
    backgroundColor: "{colors.signal-field}"
    textColor: "{colors.signal}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "30px"
  button-signal-hover:
    backgroundColor: "{colors.signal}"
    textColor: "#06110f"
  button-icon:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    width: "30px"
    height: "30px"
    padding: "0"
  field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "4px 0"
  field-boxed:
    backgroundColor: "{colors.ground-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  load-chip:
    backgroundColor: "transparent"
    textColor: "{colors.load-mod-mark}"
    typography: "{typography.figure}"
    rounded: "{rounded.none}"
    padding: "2px 5px"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.ink-3}"
    rounded: "{rounded.none}"
    padding: "3px 8px"
  tag-on:
    backgroundColor: "{colors.signal-field}"
    textColor: "{colors.signal}"
  block:
    backgroundColor: "{colors.load-mod-field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "5px 8px 5px 0"
  rail:
    backgroundColor: "{colors.ground-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
    height: "60px"
  sheet-button:
    backgroundColor: "transparent"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "32px"
---

# Design System: RugbyPhase

## Overview

**Creative North Star: "The Session Telemetry"**

RugbyPhase does not draw a list of tasks; it draws a chart of an evening. The session is plotted down a calibrated minute axis, and every drill is a block whose *height is its duration*. Editing the plan edits the plot. This is the whole system in one sentence, and every other decision below exists to keep that sentence true: geometry is data, so nothing may be sized for looks when it could be sized for minutes.

The surface reads as a lab instrument. A near-black graphite ground carries a live 5/15-minute graph ruling; bone-white ink sits on it; hairline rules in a cool desaturated green-grey separate everything. There are no rounded corners anywhere in the build, no drop shadows at rest, no soft cards. Depth comes from four stepped tonal grounds and from where a rule is drawn, never from a blur. Colour is rationed hard: a cold-to-hot load ramp (blue, amber, orange) belongs to data, one instrument teal belongs to live and focused things, one alert orange-red belongs to over-budget. Nothing else is coloured.

The system deliberately ships in **two materials**. The instrument ground is the app: dark, dense, built for a desk. The printout ground is the pitch sheet: a warm bone paper with its own faint plotter ruling, darker load inks that survive daylight and a black-ink print, generous type sizes, and its own focus and selection colours. They are not a light theme and a dark theme; they are two materials in one system, and a coach moves from one to the other when they leave the desk for the field.

**Key Characteristics:**
- Time is a real distance: one minute is `--px-per-min` pixels (7 desktop, 5.4 under 900px), and the graph grid is derived from it.
- Zero radius. Every surface is a hairline-ruled rectangle.
- Load is triple-encoded — hue, hatch density, and a text chip — so it survives greyscale and colour vision deficiency.
- Teal `--signal` is reserved for live/interactive state and never carries a data value.
- Three faces, three jobs: Archivo reads, Barlow Condensed stencils, Martian Mono measures.
- Two materials: graphite instrument and bone printout, one token set.

## Colors

A rationed instrument palette: a graphite-to-bone value range for structure, one data ramp, one live accent, one alarm — plus a warm paper set for the printed material.

### Primary
- **Instrument Teal** (`{colors.signal}`): the live channel. Focus rings, the caret and accent-color, the active drop indicator, the resize handle, the affirmative button fill, a selected tag, the accented half of the wordmark, the added-drill state. It marks *what is in hand right now* and nothing else. The snap rule is deliberately **not** teal: it lands on the selection ring, and a mark the same hue as the border beneath it reads as a thicker border rather than an event.
- **Signal Dim / Signal Field**: the teal at rest — a selection ring's outer halo, an armed button's border, the tinted background of a selected tag or an added drill. Both exist so teal can indicate without shouting.

### Secondary
The load ramp. This is a **data scale**, not a decorative palette, and it is the only place these three hues appear.
- **Cold Blue** (`{colors.load-low}`): low load.
- **Field Amber** (`{colors.load-mod}`): moderate load.
- **Hot Orange** (`{colors.load-high}`): high load.
- **Field tints** (`{colors.load-low-field}` / `-mod-` / `-high-`): the fill behind a block's hatch. Low opacity by design — the block must stay a plot region, not a coloured card.
- **Mark tints** (`{colors.load-low-mark}` / `-mod-` / `-high-`): the same three hues lifted for legible small text on the graphite ground. Used only in the load chip and the load segmented control.

### Tertiary
- **Alert Orange-Red** (`{colors.alert}`): over-budget only. The dashed limit line, the diagonal over-run hatch above it, the readout when the plan exceeds the clock, and the destructive-button hover. It never appears when the plan fits.

### Neutral
- **Graphite Ground** (`{colors.ground}`): the base of the instrument, and the body background.
- **Raised Graphite** (`{colors.ground-raised}`): rails, the minute axis, the zone gutter, hovered rows, boxed fields. One step up, no border needed.
- **Panel / Panel Hi** (`{colors.panel}` / `{colors.panel-hi}`): the library drawer and its hovered rows — the deepest-nested surface.
- **Bone Ink** (`{colors.ink}`): primary text and figures.
- **Muted Bone** (`{colors.ink-2}`): secondary text, resting button labels, lede paragraphs.
- **Note Bone** (`{colors.ink-note}`): the one secondary ink that sits on a hatched load field rather than on the ground. A block's note needs more weight than `ink-2` to stay legible through the hatch behind it.
- **Ink on Signal** (`{colors.on-signal}`): the single near-black used on a filled teal surface — the skip link and a hovered affirmative button. One value, never two near-identical ones.
- **Dim Bone** (`{colors.ink-3}`): stencil labels, meta figures, hints, placeholders, resting icon cues.
- **Hairline Rule / Strong Rule** (`{colors.rule}` / `{colors.rule-strong}`): every separator in the product, plus the scrollbar thumb. Strong is reserved for structural edges — a zone's top edge, a block's top edge, a major tick.
- **Grid Minor / Grid Major** (`{colors.grid-minor}` / `{colors.grid-major}`): the 5-minute and 15-minute ruling of the graph ground.

### Neutral — printout material
- **Bone Paper / Raised Paper** (`{colors.paper}` / `{colors.paper-raised}`): the sheet and its sticky action bar.
- **Paper Ink / Paper Ink 2** (`{colors.paper-ink}` / `{colors.paper-ink-2}`): body text and secondary text on paper. Paper Ink also draws the sheet's 2px head and foot rules and its focus outline.
- **Paper Rules** (`{colors.paper-rule}` / `{colors.paper-rule-strong}`): row separators and zone underlines.
- **Paper Load Inks** (`{colors.paper-load-low}` / `-mod` / `-high`): the same three-step ramp darkened for daylight, bright sun, and black-and-white printing.

### Named Rules

**The Data-Only Ramp Rule.** Blue, amber and orange encode load and nothing else. They never mark a state, a hover, a selection, a brand moment, or a decoration. If a value is not a load, it does not get a ramp colour.

**The Reserved Signal Rule.** Teal means live, focused, or in-hand. It never carries a data value. A screen where teal and the load ramp could be confused for the same channel is a broken screen.

**The Alarm Silence Rule.** Alert orange-red appears only when the session exceeds its budget. A screen with nothing wrong on it contains no alert colour at all.

**The Two Materials Rule.** The instrument ground and the printout ground are one system in two materials, not two themes. The paper material re-declares `color-scheme: light`, its own `::selection`, its own focus outline, and the darkened load inks; it never borrows `--ink` or `--rule` from the instrument set.

## Typography

**Display / Body Font:** Archivo Variable (with `ui-sans-serif`, `system-ui`, sans-serif)
**Stencil Font:** Barlow Condensed 500/600 (with Archivo Variable, sans-serif)
**Figure Font:** Martian Mono Variable (with `ui-monospace`, `SFMono-Regular`, monospace)

**Character:** Three faces with three non-overlapping jobs. Archivo does all reading — names, sentences, headings — at a slightly negative tracking that tightens as size grows. Barlow Condensed appears only as a stencilled, wide-tracked, uppercase zone or section label: it is the paint on the training ground, and it is never used for a sentence. Martian Mono, tabular and slightly negatively tracked, is the instrument face: every number in the product is set in it, so a duration reads as a measurement rather than as text.

### Hierarchy
- **Display** (600, `clamp(28px, 4.4vw, 42px)`, 1.08, -0.028em): first-run and empty-state titles; the pitch sheet's session title (700, `clamp(26px, 5.2vw, 38px)`, 1.06). Balanced wrapping, capped near 22ch.
- **Headline** (600, 19–25px, -0.012em to -0.03em): the session-name input in the builder rail, the running-total readout (25px, 1.05), the sheet's clock column and row names (19px).
- **Title** (500, 13.5–15.5px, -0.008em): block names, drill names, session-index rows. The workhorse of every list and every block.
- **Body** (400, 15px, 1.5): sentences and ledes; 62ch maximum measure for hints and ledes, 46–58ch for empty-state prose.
- **Label** (Barlow Condensed 600, 11–12px, 0.09–0.11em, uppercase): zone names, field labels, the library heading, the sheet's fact terms, the wordmark (17px, 0.14em).
- **Figure** (Martian Mono, tabular, -0.02em, 9–10.5px in meta and chips, up to 25px in the readout): every minute value, clock time, date, axis tick, total, chip, and keyboard key.

### Named Rules

**The Every Figure Is a Measurement Rule.** Any number a coach could act on — a duration, a clock time, a total, an axis tick, a date — is set in Martian Mono with tabular figures (`.fig`). Numbers set in the reading face read as prose and are wrong here.

**The Stencil-Is-a-Zone-Label Rule.** Barlow Condensed uppercase marks a zone, a section, or a field's name. It is never a sentence, never a paragraph, and never an editorial kicker or eyebrow above a heading.

**The Sentence-Case Prose Rule.** Sentences are set in the reading face at sentence case. Uppercase is a label device, not an emphasis device.

## Layout

The product is a full-height flex column: a fixed rail on top, a scrolling instrument body below it, and nothing floating over either. Spacing runs on a single 4px rhythm (`2 / 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64`); 8px and 16px carry most of the density, 24–64px only separate whole regions.

**The plot** is a three-column grid: a calibrated minute axis (`--axis-w`, 76px desktop / 54px mobile), a zone gutter (168px desktop / 70px mobile), and the field. All three share one vertical coordinate space in minutes, so a zone band, a block, the limit line and the drop indicator are all positioned by `minutes × --px-per-min`. This is the layout's load-bearing invariant.

**The rails** are `--rail-h` (60px) minimum, wrap their contents, and separate from the body with a hairline (a strong rule for the builder rail, which carries the readout and load profile). The library drawer is a fixed 350px panel on the right, bordered by a hairline and dropped one tonal step to `--panel`.

**Responsive.** The system has three breakpoints and each does structural work, not cosmetic work.
- **1080px** — the drills table and session index drop their column heads and reflow as wrapped rows.
- **980px** — the first-run split becomes one column and the inline load key is hidden.
- **900px** — the geometry changes: `--px-per-min` drops to 5.4 and the axis to 54px, the zone gutter narrows to 70px, block names wrap to two lines, and the library goes full-screen fixed. Touch targets grow past the drawn control via an `inset: -9px -5px` pseudo-element rather than by enlarging the control itself.
- **820px / 640px** — the index row and the sheet row switch to named grid areas so the clock, load mark, body and totals restack without losing their reading order.

### Named Rules

**The Minute Is a Distance Rule.** `--px-per-min` is geometry, not decoration. Every vertical dimension in the plot derives from it, and the graph ground's ruling is computed from it (`--px-per-min × 5` minor, `× 15` major). Never hard-code a block height, a zone height, or a grid step.

**The Hit Area Grows, the Mark Does Not Rule.** On touch, controls inside the plot keep their drawn size and gain reach through an invisible inset pseudo-element. Enlarging the drawn control would distort the coordinate space.

## Elevation & Depth

**This system has no ambient shadows and no elevation scale.** Depth is tonal and linear: four stepped grounds (`ground` → `ground-raised` → `panel` → `panel-hi`) plus hairline rules do all the work a shadow would do elsewhere. A surface is "above" another because it is lighter and because a rule was drawn between them.

Shadows appear in exactly three places, all of them functional and all of them inset or transient:

### Shadow Vocabulary
- **Selection ring** (`box-shadow: inset 0 0 0 1px var(--signal), inset 0 0 0 3px rgba(10,13,12,0.9), inset 0 0 0 4px var(--signal-dim)`): a selected block. Drawn inside the block so the block's height — its duration — is not altered by one pixel.
- **Focus ring** (`box-shadow: inset 0 0 0 2px var(--signal), 0 0 0 1px var(--ground)`): a keyboard-focused block. Global focus elsewhere is `outline: 2px solid var(--signal)` at 2px offset.
- **Drag lift** (`box-shadow: 0 10px 24px rgba(0,0,0,0.55), inset 0 0 0 1px var(--signal)`): the ghost of a block while it is being dragged, and only while it is being dragged.

Blocks also carry a dark under-edge (`border-bottom: 1px solid rgba(0,0,0,0.45)`) — a printed-plot seam that separates stacked blocks of the same load without adding a colour.

**Motion** is short and functional: 140ms `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out`) for every colour, border and opacity transition. Two named animations exist, both signals rather than flourishes, and they are two ends of one event — a duration landing on a five-minute tick: `snapRule` (620ms) draws a 3px bone rule along the edge the block just landed on, then clears; `rearm` (460ms) re-settles the running-total readout that changed with it. All motion is disabled under `prefers-reduced-motion`.

### Named Rules

**The Flat Instrument Rule.** No surface is lifted at rest. Depth is a tonal step plus a hairline. A shadow is permitted only as a response to a live state — selection, focus, or drag.

**The Ring Is Inset Rule.** Selection and focus on a plotted block are drawn inside its bounds. An outset ring would make the block read a pixel taller than its minutes, and the plot would lie.

## Shapes

**Zero radius everywhere.** The system defines no radius tokens and the build contains no `border-radius` at all. Every surface — buttons, fields, chips, tags, blocks, panels, the sheet — is a square-cornered rectangle.

Form language is drawn with **rules, not fills**. A control is a 1px hairline box (`--rule`) that darkens to `--rule-strong` on hover; a text field is a bottom hairline that turns teal on focus; a chip and a keyboard key are a 1px box in `currentColor`; a stepper and a segmented control are one hairline box with 1px internal dividers, not a row of separate buttons. Dashed hairlines carry a specific meaning: something is *empty, provisional, or a limit* — an empty zone's top edge, an empty-slot placeholder, the budget line, the example-data flag.

The signature geometry is the **hatch**: a 45° repeating 1px line over a low-opacity field, whose gap encodes load (11px low, 6.5px moderate, 4px high). It fills every block, the load-key swatch (as a border colour), the drill library's edge bar, the load profile's segment tops, and the pitch sheet's row mark. The over-budget region uses the same device at -45° in alert red, so the two hatches can never be mistaken for one another.

### Named Rules

**The No-Card Rule.** There are no rounded, filled, shadowed cards in this system. Grouping is done with a rule and a tonal step. If something looks like a card, it is wrong.

**The Dashed-Means-Absent Rule.** A dashed hairline means empty, provisional, or a boundary. Solid hairlines are structure. Do not use dashes decoratively.

## Components

### Buttons
- **Shape:** Square (0 radius), 30px tall, 12px horizontal padding, 12px/500 label with 0.02em tracking.
- **Default:** Transparent fill, hairline border, muted bone label. On hover: bone label, strong-rule border, `panel-hi` fill.
- **Signal:** Teal label on the teal field with a dim-teal border — the one affirmative action per region. On hover it inverts to a solid teal fill with near-black ink.
- **Danger:** Default at rest; on hover the label, border and 10% fill all shift to alert.
- **Icon / Bare:** 30×30 square with a centred 16px drawn icon; the bare variant hides its border until hover. Inside the plot, tool buttons shrink to 24×24 and sit on a `rgba(10,13,12,0.55)` scrim so they stay legible over any hatch.
- **Disabled:** 0.4 opacity, `not-allowed`. No colour change.

### Chips
- **Load chip:** Martian Mono 9.5px/600, uppercase, 0.04em, 2×5px padding, 1px border in `currentColor`, colour from the mark tints. It is the *text* leg of the load encoding and must not be dropped when the hatch is already present.
- **Tag (library filter):** 11px, 3×8px padding, hairline border, dim-bone label. Selected: teal label, dim-teal border, teal field.

### Cards / Containers
There are none. Regions are defined by a tonal ground plus a hairline border: rails and axis columns sit on `ground-raised`, the library drawer on `panel`, list rows on `ground` with a hairline bottom and a `ground-raised` hover. Internal padding is 16px for regions, 8–12px for rows.

### Inputs / Fields
- **Style:** Underline by default — transparent background, no border except a 1px bottom hairline, full width, 4px vertical padding.
- **Hover / Focus:** The underline strengthens on hover and turns teal on focus; the outline is suppressed because the underline *is* the focus indicator. Placeholders are dim bone.
- **Boxed variant:** For search and standalone entry — 1px hairline box on `ground-raised`, 8×12px padding, teal border on focus.
- **Inline-edit fields** (session name, drill name, zone name): render as plain text with a transparent bottom border that appears as a hairline on hover and teal on focus. Editing is not a mode; the text is the field.
- **Stepper:** A single hairline box holding a minus button, a Martian Mono value (34px min width), and a plus button, all 28px tall with no internal borders.
- **Segmented (load selector):** One hairline box with 1px dividers; the selected segment takes the mark tint and the matching load field. It is a data control, so it is the one interactive control allowed to wear ramp colour.

### Navigation
The top rail carries the wordmark (Barlow Condensed 600, 17px, 0.14em uppercase, with the second half in teal), instrument meta labels in Martian Mono at 10.5px uppercase, a flexible spacer, and the region's actions on the right. It never scrolls away in the plot view; the sheet's action bar is sticky and disappears entirely in print.

### The Plot (signature component)
The centrepiece and the reason the system exists.
- **Minute axis:** Absolutely-positioned ticks at `minute × --px-per-min`; 7px minor / 13px major, major ticks in strong rule, labels in Martian Mono 10.5px dim bone, right-aligned outside the tick.
- **Zone band:** A stencilled band in the gutter whose *height is the zone's duration*, opened by a strong top rule (dashed when the zone is empty), with an inline-editable name, a Martian Mono duration, and tools that fade in at 140ms on hover or focus-within.
- **Block:** An absolutely-positioned hatched region whose *height is the drill's duration*. A 20px grip column on the left, the drill name (500, 13.5px, truncated), an optional note that only renders at full size, then the minute figure and the load chip. Three density tiers (`tight` / `mid` / `full`) reveal progressively more as the block gets taller; the block never grows to fit its content.
- **Budget line:** A dashed alert hairline at the session's budget minute, with an uppercase alert label, and a -45° alert hatch filling the overrun region above it.
- **Live affordances:** Drop indicator (2px teal rule with a 2×8px teal flag), resize handle (9px hit strip at the block's bottom edge revealing a 2px teal rule), snap mark (a teal rule that draws left-to-right over 620ms then clears), drag ghost (0.92 opacity, lifted, teal-ringed).
- **Interaction is direct:** Drag to reorder, drag the bottom edge to change duration. Durations snap to a 5-minute step between 5 and 90 minutes; the plot is the editor, not a preview of one.

### The Load Profile
A miniature bar chart welded into the builder rail: one column per drill, height by load, top edge in the load hue, zone groups separated by a hairline, a baseline in strong rule, an alert hairline marking the budget position. Segments are buttons that brighten 55% on hover and scroll the plot to that block. It is the session's shape at a glance, in about 40px of rail.

### The Pitch Sheet (second material)
The printout. Bone paper with a 36px plotter ruling, 780px measure, a 2px paper-ink rule under the head and above the foot, facts as Barlow Condensed terms over Martian Mono values, and rows built as `clock | load mark | body | minutes`. Type sizes jump (17–19px body-level, `clamp(26px, 5.2vw, 38px)` title) because this material is read at arm's length in daylight. The load mark is a 10px hatched bar with a 1px hatch-line border — the same triple encoding, in inks that survive a monochrome printer. In print, the action bar is removed, the ground goes pure white, the plotter ruling is dropped, and the measure is released.

## Do's and Don'ts

### Do:
- **Do** derive every vertical dimension in the plot from `--px-per-min` (7 / 5.4). A minute is a distance; the plot must never lie about duration.
- **Do** encode load three ways at once — hue, hatch gap (11px / 6.5px / 4px), and the text chip — so the value survives greyscale, a monochrome printout, and colour vision deficiency.
- **Do** reserve teal `--signal` for live, focused, in-hand state, and reserve alert for over-budget only.
- **Do** set every number in Martian Mono with tabular figures (`.fig`), and every zone or section label in Barlow Condensed uppercase (`.stencil`).
- **Do** build groupings from a tonal step plus a hairline rule, with 0 radius, on the 4px spacing rhythm.
- **Do** draw selection and focus rings inset on plotted blocks so they never change a block's height.
- **Do** give the paper material its own ink, rule, load and focus colours; never let it inherit the instrument set.
- **Do** grow touch reach with an invisible inset pseudo-element rather than by enlarging the drawn control.
- **Do** keep motion at 140ms `--ease-out` for state, and honour `prefers-reduced-motion`.

### Don't:
- **Don't** use a ramp colour (blue / amber / orange) for anything that is not a load value — no hovers, no brand moments, no decoration.
- **Don't** use teal to represent a data value; it would collide with the load channel.
- **Don't** introduce a border-radius, a filled card, or an ambient drop shadow. Depth is tonal; shadows are permitted only for selection, focus, and drag.
- **Don't** set a sentence in Barlow Condensed, and don't put an uppercase stencil label above a heading as an editorial kicker or eyebrow.
- **Don't** let a block grow to fit its content. Content is revealed by density tier; the height belongs to the minutes.
- **Don't** show alert colour on a session that fits its budget.
- **Don't** use dashed rules decoratively — a dash means empty, provisional, or a limit.
- **Don't** hard-code a grid step, a block height, or an axis measurement that could be computed from `--px-per-min`.
