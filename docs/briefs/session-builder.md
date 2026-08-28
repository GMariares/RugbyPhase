# RugbyPhase — Session Builder brief

Confirmed by the user on 2026-08-28 via `/impeccable shape session-builder`.
Direction chosen through the concept-seed process (seed key `e7bb8831`, round 3,
assigned grounded direction). This is a shape brief: it records what to build
and the chosen direction; the direction contract and DESIGN.md belong to the
build itself.

## 1 · Job and audience

Rugby coaches and analysts. Two scenes: composing a session at a desk
(desktop), and referencing it pitch-side on a phone, outdoors, in bright
light. Visitor mode: **Operate** — task completion outranks expression.

## 2 · Outcome and proof

A coach assembles a complete, well-timed session in minutes from a reusable
drill library. The proof is trust in time: durations, section subtotals, and
the running total are always visible and always correct. No content exists
yet — credible empty states are first-class deliverables, and nothing
(drills, clubs, stats) may be fabricated as if real.

## 3 · Selected direction: Session Telemetry

The plan as the performance lab's own document. Graph-grid ground; each drill
is a plotted block whose **size is its minutes** and shade its intensity;
thermal accents for load; tabular mono figures; sport-science hardware
character in the details.

- **Structural thesis:** the session IS its chart — editing the plan is
  editing the plot.
- **Signature interaction:** dragging and resizing drill blocks directly on
  the time axis, snapping to 5-minute ticks, totals recalculating live.
- **Disciplines carried in from the beaten hand:** chrome pinned to edges
  with content owning the center; committed data density on desktop; every
  screen directly addressable; sections wear their literal coach-given names
  as stenciled labels; one dominant field per phone viewport.
- **Implementation consequence:** time-proportional layout is the core
  engine (SVG/CSS grid time axis), not a styled list.
- **Honest risk:** must feel like rugby's lab, not a generic analytics
  dashboard.

## 4 · Scope and boundaries

Full flow: sessions list → session builder (drill picker + inline quick
drill creation) → drill library → glanceable mobile session view (coach
keeps their own time; layout leaves room for a future run mode).
Production-ready fidelity.

Anti-goals: no season planning, no player sharing, no generic SaaS dashboard
look, no invented sport-science claims, no fake data.

## 5 · States and ranges

Sessions typically 60–120 min, 2–6 coach-named sections, 1–8 drills per
section; drill names 2–60 characters, descriptions optional. Empty library
and empty session designed deliberately. Local-first persistence means
loading/error states are minimal but not absent.

## 6 · Interaction and layout

Desktop builder: a calibrated time spine with proportional blocks; library
slides in as a panel; running total fixed and permanent. Mobile view: large
tabular numerals, sunlight-legible contrast, one-thumb scrolling, one
dominant field per viewport. Reordering and duration edits are direct
manipulation; state changes are marks and figures, never color alone.

## 7 · Constraints and open decisions

Vite + React + TypeScript; browser-local persistence for now. Accessibility:
outdoor-legible contrast, generous touch targets, no color-only state.

Open decisions a builder must not invent:

- the intensity scale's semantics (RPE vs. zones vs. plain low/med/high);
- union-vs-league terminology (stay neutral);
- drill diagrams (text-first, space reserved).
