---
version: 1
slug: "src-routes-builder-tsx"
primary_target: "src/routes/Builder.tsx"
related_targets: ["src/routes/Plan.tsx","src/routes/Sessions.tsx","src/routes/Drills.tsx","src/components/Plot.tsx"]
---

Scope: the session builder and the surfaces it needs to be usable — sessions
index, builder, drill library (panel and full route), and the pitch sheet.
Visitor mode: Operate.

Audience and job: rugby coaches and analysts. Two scenes, both first-class —
composing a session at a desk, and reading it pitch-side on a phone in
daylight. The task is assembling a well-timed session from reusable drills;
the proof is that durations, zone subtotals and the running total are always
visible and always correct.

Direction: Session Telemetry (seed key e7bb8831, round 3, user steered
"more rugby soul"). The session is its own chart — a block's height IS its
minutes and its hatch IS its load, so editing the plan edits the plot.
Memorable moment: dragging a block's bottom edge and watching the whole
session below it reflow against a calibrated clock axis.

Material split: the app is the instrument (graphite ground, live 5/15-minute
graph grid) and the pitch sheet is the printout (bone paper, dark ink, large
tabular clocks). One system, two materials, chosen from the two use scenes
rather than by category habit.

Constraints: no colour-only state; load is carried by hue, hatch density and
a text chip together. Everything is local to the browser. Drag is an
enhancement over keyboard and stepper controls, never the only way.

Unresolved, and not for a builder to invent: the load scale's semantics
(RPE vs zones vs plain), union-vs-league terminology, and how drill diagrams
are authored. Season planning and player-facing sharing stay out of scope.
