---
name: plan-feature
description: Plan a new feature, or refine an existing one, across requirements, designs, Gherkin specs, and implementation plans before production code.
disable-model-invocation: true
---

# Plan Feature

Orchestrate pre-implementation planning. Delegate via Task subagents; do not substitute for specialists.

Names below are skills, not subagent types. For each one, launch a general-purpose subagent and tell it to read and follow `ai/skills/<skill>/SKILL.md`. For `principal-review`, also name the lens in brackets.

**Quality gate:** No plan is complete without `.feature` files, `[scene]-design.md` specs linked to HTML prototypes, and `/plans/iteration-x.md` referencing all three.

## Quick start

1. Read the feature, increment, or refinement request.
2. Create a todo list mirroring the phases below.
3. Launch subagents per phase; run parallel batches concurrently.
4. Stop at human gates; resume only after `/feedback/` has checkbox decisions.
5. End with a concise planning summary.

## Refining an existing feature

Use the same phases on existing artifacts when the trigger is UX feedback, a bug report, or an extension request:

- **Phase 1:** run only `define-product-requirements` — re-prioritize value, then define change goals and behavior updates.
- **Phases 2–4:** update existing designs, `.feature` files, and plans instead of creating new ones. Keep scene ↔ HTML links intact, and reference every changed artifact in the plan.
- **Phases 5–7:** unchanged. Skip a phase whose artifacts the change does not touch, and say so.

## Phase 1 — Discovery (parallel)

`define-product-requirements` · `principal-review` (po)

## Phase 2 — Design (sequential)

Launch `design-ux-prototypes`:
- `[scene]-design.md` in `docs/designs/`
- HTML prototypes with empty, loading, success, and error states
- Each scene doc links to its HTML file

## Phase 3 — Behavioral spec

**First:** `write-gherkin` — `.feature` files in `features/`.

**Then parallel:** `review-bdd-artifacts` · `principal-review` (qa)

Principal QA may record questions in `/feedback/feature [name].md`.

## Phase 4 — Implementation strategy

**First:** `implement-frontend-with-tdd` — draft `/plans/summary.md` and `/plans/iteration-x.md`. Every plan must link `.feature` files, design docs, and HTML prototypes.

**Then parallel:** `review-frontend-production-code` · `principal-review` (engineer, technical feasibility)

Build/CI blocked → `manage-build-pipeline`, then retry.

## Phase 5 — Principal review (parallel)

`principal-review` (engineer) · `principal-review` (po) · `principal-review` (qa)

Record trade-off questions in `/feedback/iteration [x].md` or `/feedback/feature [name].md`.

## Phase 6 — Human gate

Stop and notify the human when `/feedback/` has open questions. Do not advance until checkbox decisions exist.

## Phase 7 — Post-feedback fixes

Launch `implement-frontend-with-tdd` to update plans and linked artifacts per `/feedback/` decisions.

## Reporting

- Short phase-oriented progress updates.
- When blocked: phase, blocking role, needed human decision.
- Final summary: artifacts produced, open risks, readiness for `/new-feature`.

**Git Policy:** Do NOT commit unless the user explicitly asks.
