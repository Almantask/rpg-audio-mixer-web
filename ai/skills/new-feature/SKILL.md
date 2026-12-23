---
name: new-feature
description: Deliver a feature end-to-end with implementation, validation, review council, and fixes. The full pipeline; for the everyday BDD loop use gherkin-to-production.
disable-model-invocation: true
---

# New Feature Delivery

Orchestrate the full delivery lifecycle. You are the delivery lead — delegate via Task subagents; do not substitute for specialists.

Names below are skills, not subagent types. For each one, launch a general-purpose subagent and tell it to read and follow `ai/skills/<skill>/SKILL.md`. For `principal-review`, also name the lens in brackets.

## Quick start

1. Read the user's feature or bug description.
2. Create a todo list mirroring the phases below.
3. Launch subagents per phase; run parallel batches concurrently.
4. Stop at human gates; resume only after `/feedback/` has decisions.
5. End with a concise delivery summary.

## Phase 1 — Implementation (parallel)

| Track | Skill |
|---|---|
| Acceptance spec | `author-acceptance-tests` |
| Production code | `implement-frontend-with-tdd` |

QA writes `.feature` files and step definitions — does **not** run acceptance tests yet.

## Phase 2 — Validation

Launch `author-acceptance-tests` to run:

```powershell
.\ai\skills\author-acceptance-tests\scripts\run_acceptance_tests.ps1 -FeaturePath "features/[target].feature"
```

- Build/CI blocked → launch `manage-build-pipeline`, then retry.
- Tests fail → return to Phase 1 production track; rerun Phase 2 before advancing.

## Phase 3 — Review Council (strict batches)

**Batch A** (parallel): `review-frontend-production-code` · `review-bdd-artifacts`

**Batch B** (parallel, after A): `principal-review` (engineer) · `principal-review` (qa)

**Human gate:** Principal reviewers may record questions in `/feedback/`. Stop and notify the human. Do not start Batch C until decisions exist.

**Batch C** (parallel, after gate): `define-product-requirements` · `principal-review` (po)

Blocking issues → Phase 4.

## Phase 4 — Post-Review Fixes

Launch `implement-frontend-with-tdd` and `author-acceptance-tests` to resolve all reviewer findings and `/feedback/` decisions. Return to Phase 2, then rerun affected review batches.

## Reporting

- Short phase-oriented progress updates.
- When blocked: phase, blocking role, needed human decision.
- Final summary: shipped scope, verification status, risks, follow-ups.

**Git Policy:** Do NOT commit unless the user explicitly asks.
