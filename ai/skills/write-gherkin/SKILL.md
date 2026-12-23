---
name: write-gherkin
description: Writes and refines Cucumber .feature files from decided requirements, checked /feedback answers, or design specs. Use when converting requirements, feedback decisions, or scene designs into Gherkin, or when updating existing features to match them.
---

# Write Gherkin

Turn a decided source into refined `.feature` files. Gherkin only — no step definitions, production code, or design edits.

Run the phases yourself, in order. Use general-purpose subagents only for large batches of feature files, and tell each one to read and follow the skill named in its phase.

## Quick start

1. Identify the source (requirements or design) and the target `features/` path. Ask if the mapping is unclear.
2. **Human gate** — if blocking `/feedback/` checkboxes are empty, stop (see [REFERENCE.md](REFERENCE.md#human-gate)).
3. Work through the three phases below. Phase 2 runs **once**; no review loops.
4. Summarize coverage, deltas, and BDD improvements applied.

## Pick the source

| Source | Read | Do not use |
|---|---|---|
| **Requirements** | `docs/requirements/*.md`, checked options in `feedback/feature *.md` | Design docs as source of truth |
| **Design** | `docs/designs/*-design.md`; add `platform-design.md` for shell, navigation, or shared layout | — |

- Never use `docs/designs/answered-questions-dont-refer/`.
- Checked feedback overrides conflicting draft AC wording.
- Peer `.feature` files supply terminology only, not new rules.
- Map features to design docs by domain name (e.g. `features/home/` → `home-design.md`).

Precedence, exclusions, and mapping examples: [REFERENCE.md](REFERENCE.md).

## Phase 1 — Align with the source

Follow the Gherkin rules in `ai/skills/author-acceptance-tests/SKILL.md`.

- **From requirements:** map each AC and decided edge case to scenarios.
- **From design:** cross-check every scenario against the design and fix gaps, drift, or outdated wording.
- Cover behavior, empty/loading/error/recovery states, navigation, and terminology.
- Correctness only — no BDD style review yet. Do not invent rules for undecided questions.

**Deliver:** scenarios added/changed/removed, each with its AC, feedback ID, or design reference.

## Phase 2 — BDD review (once)

Follow `ai/skills/review-bdd-artifacts/SKILL.md` on the Phase 1 files only. Suggest, do not edit. Skip its toolchain build; no code changed.

**Deliver:** severity-tagged findings (`CRITICAL`–`LOW`) with concrete rewrites.

## Phase 3 — Apply improvements

- Apply `CRITICAL`, `HIGH`, and `MEDIUM`; apply `LOW` when straightforward.
- Skip a suggestion that conflicts with the source's intent, with a brief rationale.
- Flag contradictions in the source to the user — do not guess.

## Reporting

Files changed, ACs/feedback IDs or design gaps covered, undecided items deferred, BDD suggestions applied vs. skipped.

**Next step:** `gherkin-to-production`.

**Git Policy:** Do NOT commit unless the user explicitly asks.
