# RugbyPhase

A training planner for rugby coaches. A session is laid out on a real time
axis: every drill is drawn to the minutes it takes, so the shape of the
session — where the load sits, whether it fits the clock — is visible before
you read a single word.

## Running it

```bash
npm install
npm run dev      # development server
npm run build    # type-check and build to dist/
npm run preview  # serve the built app
npm run lint
```

## What is here

| Route | What it is |
| --- | --- |
| `/` | Sessions index. Each row carries the session's load profile, so you scan shapes rather than titles. |
| `/session/:id` | The builder. The plot: a calibrated minute axis, coach-named zones, and drill blocks drawn to scale. |
| `/session/:id/plan` | The pitch sheet — the same session as a printout, sized to read in daylight with a ball under your arm. |
| `/drills` | The drill library. Each drill keeps a default duration and load. |

## How the plot works

The builder is a coordinate space, not a styled list. A block's **height is
its duration** and its **hatch is its load**, so editing the plan edits the
chart:

- Drag a block's bottom edge to change its duration; it snaps to 5 minutes
  and everything below it reflows live.
- Drag a block by its grip to move it within or across zones.
- Keyboard: `+` / `-` change the duration, `Alt` with the arrow keys moves a
  block, `Delete` removes it. Every drag has a button equivalent, so nothing
  needs a pointer.

Load is carried three ways at once — hue, hatch density, and a text chip —
so it survives greyscale, colour-blind vision, and bright sunlight.

## Two materials, one system

The app is the instrument: a graphite ground under a live 5/15-minute graph
grid. The pitch sheet is the printout: dark ink on bone paper with large
tabular clock times. The split comes from the two real use scenes recorded in
`PRODUCT.md` — planning at a desk, and reading outdoors where a light ground
wins.

## Data

Everything lives in this browser (`localStorage`, key `rugbyphase.v1`). There
is no account, no server, and nothing is uploaded. A session made on a laptop
will not appear on a phone.

The example week and example drills are **authored demonstration content**.
They are flagged in the data, labelled "Example" in the interface, and can be
removed in one action. They are ordinary training drills, attributed to
nobody, and make no sport-science claim.

## Open decisions

Recorded rather than invented — see `PRODUCT.md` and
`docs/briefs/session-builder.md`:

- **The load scale's meaning.** Low / moderate / high are deliberately plain.
  Whether this becomes RPE, heart-rate zones, or stays a coach's judgement is
  undecided.
- **Union vs league terminology.** The vocabulary stays neutral until the
  product picks a code.
- **Drill diagrams.** Text-first for now, with room reserved.
- **Persistence.** Local-first today; accounts and sync are unresolved.

Out of scope by decision: season planning, and player-facing sharing.

## Design documentation

- `PRODUCT.md` — durable product truth.
- `DESIGN.md` — the built visual system.
- `docs/briefs/session-builder.md` — the confirmed brief for this surface.
- The direction contract is an HTML comment at the top of `<body>` in
  `index.html`, and survives into the production build.
