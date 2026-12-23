---
description: End-to-end feature delivery for the web app — implementation, validation, review, and fixes.
---

# Feature Delivery Workflow

Used by `/new-feature`.

Names in backticks are skills in `ai/skills/<skill>/SKILL.md`; the word in brackets after `principal-review` is its lens.

Follow phases in strict sequence. Commands require user approval when run in the IDE.

## Phase 1: Implementation

Both `author-acceptance-tests` and `implement-frontend-with-tdd` work in parallel:

- **QA Tester:** Writes BDD `.feature` files and Playwright step definitions. *Does NOT run E2E yet.*
- **Frontend Engineer:** Implements React/TypeScript via TDD (Vitest + RTL) for components, hooks, and client logic.

## Phase 2: Validation

- **QA Tester** runs E2E: `.\ai\skills\author-acceptance-tests\scripts\run_acceptance_tests.ps1 -FeaturePath "features/[target].feature"`.
- Build/CI blocked → **DevOps Engineer (`manage-build-pipeline`)**.
- Tests fail → **Frontend Engineer** fixes; rerun until green.

## Phase 3: Review Council (parallel batches)

**Batch A:** `review-frontend-production-code` (production React) · `review-bdd-artifacts` (BDD artifacts)

**Batch B:** `principal-review` (engineer) · `principal-review` (qa)

**Human gate:** Pause if principals raised `/feedback/` questions.

**Batch C:** `define-product-requirements` · `principal-review` (po)

## Phase 4: Post-Review Fixes

`implement-frontend-with-tdd` + `author-acceptance-tests` address feedback; incorporate `/feedback/` decisions; rerun Phase 2 and affected reviews.
