# Principal Review — Reference

Question banks for each lens, then reading lists.

## Value & scope (po)

Principles: *Escaping the Build Trap* (Perri), *Continuous Discovery Habits* (Torres), *Inspired* (Cagan).

- Who is the primary user moment this feature serves — prep, live session, or post-session?
- Does the `So that` clause match what the scenarios actually guarantee?
- What is the smallest set of scenarios that still delivers the core outcome?
- Are any scenarios ahead of current iteration priority (`@iterN` tags)?
- Does the feature span two problems that belong in separate files or iterations?
- Which scenarios trace to a documented user need vs. an assumed edge case?

**Scope review signals:** behavior duplicated in another feature; hyper-specific policy (e.g. "3 minutes") without stated rationale; scenarios that don't connect to the Feature narrative.

## Experience (designer view)

Principles: shadcn/ui patterns, progressive disclosure, state-driven design.

- For each user action, are **empty**, **loading**, **success**, and **error** states addressed or explicitly out of scope?
- If a scenario references a screen, what happens with zero items, empty lists, or partial data?
- Are destructive or irreversible actions (delete, batch removal, reset) specified clearly?
- Is navigation consistent with route and layout conventions?
- Are disabled controls explained — condition and recovery?
- Are timing-sensitive interactions (debounce, animations, transitions) defined enough for consistent UX?

**Gap signals:** `When` without observable `Then`; success-only paths; controls named in one scenario but undefined elsewhere.

## Technical feasibility (engineer)

Principles: State consistency, async operations, data integrity, error resilience.

- Are asynchronous interactions and loading boundaries clearly specified?
- What happens when network requests fail, timeout, or return validation errors?
- How are concurrent edits, optimistic updates, or conflict resolutions handled?
- Are offline/cache policies and storage requirements aligned with application constraints?
- Are edge cases (rate limits, payload size limits) addressed?

**Gap signals:** untracked asynchronous operations; missing error recovery flows; ambiguous state persistence policies.

## Behavioral completeness (qa)

Principles: *Specification by Example* (Adzic), *Explore It!* (Hendrickson).

- What rules are implied but not exemplified? (Invert each `Then`.)
- Do `Background` steps hide preconditions readers need in individual scenarios?
- Do multiple scenarios repeat the same rule with only different entity names?
- Could scenarios consolidate into a `Scenario Outline` with an `Examples` table?
- Do scenarios depend on another feature file without cross-referencing it?
- Are negative paths as concrete as positive paths?

**Simplification signals:** parallel scenarios differing only by nouns; cosmetic UI state split from behavioral scenario; duplicate `Given` chains.

## Reading lists

### engineer

- *The Staff Engineer's Path* (Tanya Reilly)
- *Staff Engineer* (Will Larson)
- *Designing Data-Intensive Applications* (Martin Kleppmann)
- *A Philosophy of Software Design* (John Ousterhout)
- *Building Microservices* (Sam Newman)
- *The Pragmatic Programmer* (Hunt & Thomas)
- *Site Reliability Engineering* (Google)
- *Domain-Driven Design* (Eric Evans)
- *Effective TypeScript* (Dan Vanderkam)
- *Learning React* (O'Reilly)
- *Refactoring UI* (Wathan & Schoger)
- *Web Performance in Action* (Wagner)

### po

- *Good Strategy/Bad Strategy* (Richard Rumelt)
- *Escaping the Build Trap* (Melissa Perri)
- *Continuous Discovery Habits* (Teresa Torres)
- *Inspired*, *Empowered* (Marty Cagan)
- *Hooked* (Nir Eyal)
- *Project to Product* (Mik Kersten)

### qa

- *Explore It!* (Elisabeth Hendrickson)
- *Leading Quality* (Ronald Cummings-John)
- *Agile Testing*, *More Agile Testing* (Crispin & Gregory)
- *Modern Testing Principles* (Alan Page & Brent Jensen)
- *Site Reliability Engineering* (Google)
- *The Goal* (Eliyahu M. Goldratt)
- *Specification by Example* (Gojko Adzic)
- *Discovery*, *Formulation* (Seb Rose & Gáspár Nagy)
- *BDD in Action* (John Ferguson Smart & Jan Molak)
- *The Cucumber Book* (Matt Wynne)
