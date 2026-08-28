# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React + TypeScript. Chosen for the highly interactive session-builder UI (drag/compose/reorder) and a component model that keeps the drill library and builder consistent; no server rendering need was identified. Persistence/backend is an open decision — start local-first (browser storage) and revisit when sharing or multi-device sync becomes a requirement.

## Users

Primary: rugby coaches and analysts, from club to performance level, planning training. Two situations matter: composing sessions ahead of time at a desk (desktop), and referencing or adjusting them pitch-side on a phone (mobile). The product must work well in both; the user confirmed desktop and mobile are equally in scope.

## Product Purpose

RugbyPhase is a training planner for rugby coaches. It lets a coach build training sessions from drills and maintain a drill library, so planning a session is faster, more structured, and reusable than notes, spreadsheets, or whiteboard photos. Success: a coach can assemble a complete, well-timed session in minutes and find the right drill without re-inventing it.

## Capabilities and Constraints

Confirmed in scope:

- **Session builder** — compose a training session from blocks/drills with timings and objectives.
- **Drill library** — a browsable, searchable catalog of drills with diagrams/descriptions.

Explicitly out of scope for now (not selected by the user):

- Season planning / periodization across weeks or months.
- Player-facing sharing of sessions or programs.

Open decisions (recorded, not invented):

- Persistence model (local-only vs. accounts/backend) — undecided.
- Whether drill diagrams are drawn in-app, uploaded images, or text-only — undecided.
- Rugby code focus (union vs. league) and terminology defaults — undecided; avoid hard-coding one until confirmed.

## Operating Context

Planning happens at a desk before training; consultation happens pitch-side, outdoors, often on a phone, sometimes with poor connectivity and in bright light. Sessions are time-boxed (a training evening has a fixed length), so durations and running totals are first-class facts, not decoration.

## Brand Commitments

Name: **RugbyPhase**. No logo, colors, or other identity assets exist yet; none are binding.

## Evidence on Hand

None. The repository is greenfield — no drill content, imagery, testimonials, user data, or metrics exist. Future work must not fabricate drills attributed to real coaches/teams, testimonials, user counts, or club names presented as real.

## Product Principles

1. **Plan fast, reuse everything** — the library exists so a session is assembled, not authored from scratch each time.
2. **Time is the backbone** — a session is a timed sequence; totals, blocks, and durations must always be visible and trustworthy.
3. **Desk to pitch** — everything authored on desktop must be legible and usable one-handed on a phone outdoors.
4. **Coach's vocabulary** — use real rugby training terminology (warm-up, units, phases, conditioning) rather than generic "task/item" language, without committing to union-vs-league jargon until confirmed.
5. **No invented content** — the product ships empty of drills until real ones are added; design for a credible empty state, not fake data.
