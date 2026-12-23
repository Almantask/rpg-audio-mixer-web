---
name: gherkin-to-production
description: Implements production code from existing Cucumber feature files and scene design specs using the Double BDD loop — features define behavior, designs define looks. Use when specs and designs already exist, or shipped UI must match Gherkin without rewriting features.
---

# Gherkin to Production

Implement from **existing** artifacts, one scenario slice at a time.

Run both loops yourself in the main session. Use general-purpose subagents only for large batches of independent slices, and tell each one to read and follow the skill file named in its step.

**Source of truth:** `.feature` files → behavior · `docs/designs/*-design.md` + HTML prototypes → looks. On conflict: features win for logic and flows; designs win for layout, copy, and visual states. Escalate contradictions — do not guess.

**Not this skill:** write or refine `.feature` files → `write-gherkin`. Optional, user-run: planning → `/plan-feature`; full delivery with review council → `/new-feature`.

## Quick start

1. Identify target scope (feature file(s), screen, or iteration).
2. Create a todo list mirroring the phases below.
3. Run **Loop 1 (Discovery)** — map artifacts and slice work before coding.
4. Run **Loop 2 (Build)** — TDD inner loop + acceptance outer loop per slice.
5. End with verification status, files changed, and open conflicts.

## Inputs

| Input | Location |
|---|---|
| Behavior | `features/<domain>/*.feature` (user-specified or inferred from scope) |
| Looks | `docs/designs/*-design.md`, linked HTML in `docs/designs/` |
| Shared shell | `docs/designs/platform-design.md`, `docs/designs/home-design.md` |
| Plans (optional) | `/plans/iteration-x.md` when present |
| **Excluded** | `docs/designs/answered-questions-dont-refer/` — never source of truth |

Map features to design docs by domain (e.g. `features/trash/` → `trash-design.md`). Ask the user if mapping is unclear.

## Loop 1 — Discovery

**Goal:** Understand what to build before touching production code.

- Read the target `.feature` files; list scenarios, tags, and missing step definitions.
- Read the mapped design docs and HTML; inspect `src/` for existing components to extend.

**Deliver:** implementation slice list — scenario → components/hooks → design states (empty, loading, success, error). Mark slices already green in code vs. pending.

**Human gate:** Stop on feature↔design contradictions or ambiguous scope. Record in `/feedback/`; resume after decisions.

## Loop 2 — Build (per slice)

Work scenario-by-scenario or by small batches. For each pending slice:

### Inner loop — TDD (production)

Follow `ai/skills/implement-frontend-with-tdd/SKILL.md`:

- **RED** → failing Vitest/RTL test for observable behavior from the scenario.
- **GREEN** → minimum React/TypeScript to pass; match design spec for layout and states.
- **REFACTOR** → clean without breaking tests.

Behavior from **features**; visuals from **designs**. Do not invent scenarios or UI not in artifacts.

### Outer loop — Acceptance (BDD)

Follow `ai/skills/author-acceptance-tests/SKILL.md`:

- Add or extend Playwright step definitions in `e2e/steps/` for the scenario.
- Do **not** run E2E until the slice has production code and compiles.

### Validate slice

```powershell
.\ai\skills\author-acceptance-tests\scripts\run_acceptance_tests.ps1 -FeaturePath "features/<target>.feature"
```

- Local build blocked → fix it, then retry. CI or pipeline changes → tell the user and suggest `/manage-build-pipeline`.
- Failures → return to inner/outer loops for that slice; do not advance. Never weaken a test to make it pass.

Repeat until all target scenarios are green.

## Quality gates

Before handoff, all must pass:

```bash
npm run typecheck
npm run lint
npm test
```

Plus acceptance tests for the target feature path(s). If features or step definitions changed, check them once against `ai/skills/review-bdd-artifacts/SKILL.md`.

## Reporting

Loop-oriented progress updates; final summary: scenarios shipped, files changed, gates, conflicts. Mention `/new-feature` if the user wants the full review council.

**Git Policy:** Do NOT commit unless the user explicitly asks.
