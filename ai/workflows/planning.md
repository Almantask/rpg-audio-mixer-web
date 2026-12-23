---
description: Plan a new web feature from requirements to designs, Gherkin specs, and implementation strategy.
---

# Feature Planning Workflow

Used by `/plan-feature`.

Names in backticks are skills in `ai/skills/<skill>/SKILL.md`; the word in brackets after `principal-review` is its lens.

## Phase 1: Discovery (parallel)

- `define-product-requirements` + `principal-review` (po)

## Phase 2: Design

- `design-ux-prototypes` — `[scene]-design.md`, HTML prototypes in `docs/designs/`, all UI states

## Phase 3: Behavioral spec

- **First:** `write-gherkin` — Gherkin in `features/`
- **Then parallel:** `review-bdd-artifacts` · `principal-review` (qa)

## Phase 4: Implementation strategy

- **First:** `implement-frontend-with-tdd` — `/plans/summary.md`, `/plans/iteration-x.md` (link features, designs, HTML)
- **Then parallel:** `review-frontend-production-code` · `principal-review` (engineer)
- CI blocked → `manage-build-pipeline`

## Phase 5: Principal review (parallel)

`principal-review` (engineer) · `principal-review` (po) · `principal-review` (qa) → `/feedback/`

## Phase 6–7: Human gate, post-feedback fixes (`implement-frontend-with-tdd`)
