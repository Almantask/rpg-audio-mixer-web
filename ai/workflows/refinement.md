---
description: Refine existing web feature specs, designs, and plans.
---

# Feature Refinement Workflow

Used by `/plan-feature` when refining an existing feature.

Names in backticks are skills in `ai/skills/<skill>/SKILL.md`; the word in brackets after `principal-review` is its lens.

## Phase 1: Priority — `define-product-requirements`

## Phase 2: Design update — `design-ux-prototypes`

## Phase 3: Spec update

- **First:** `write-gherkin` — update `features/`
- **Then parallel:** `review-bdd-artifacts` · `principal-review` (qa)

## Phase 4: Plan update

- **First:** `implement-frontend-with-tdd` — update plans with links to changed artifacts
- **Then parallel:** `review-frontend-production-code` · `principal-review` (engineer)
- CI blocked → `manage-build-pipeline`

## Phase 5–7: Principal review, human gate, fixes (`implement-frontend-with-tdd`)
