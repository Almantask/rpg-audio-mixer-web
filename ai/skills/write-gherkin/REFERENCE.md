# Write Gherkin — Reference

## Human gate

Stop before Phase 1 when the requirements doc or feedback file marks decisions as blocking and those checkboxes are still empty.

1. List open inquiry IDs (e.g. `LIT-00`, `LIT-03`).
2. Do not author or rewrite scenarios that depend on them.
3. Resume only after checkboxes exist, or the user explicitly scopes a fully decided subset.

Unchecked options are never source of truth. Do not invent product answers.

## Precedence

**Requirements source** — when inputs conflict, apply in order:

1. Checked `/feedback/` options
2. Non-negotiable ACs in `docs/requirements/`
3. Peer `.feature` terminology (wording only — not new rules)

**Design source** — `*-design.md` is the source of truth; resolved decisions belong there. If a design contradicts a checked decision or an AC, flag it to the user.

## Mapping examples

**Good — decided slice to focused features**

```text
docs/requirements/user-profile.md
+ feedback (UP-00 = browse+archive, UP-09 = user updates only, …)
→ features/profile/browse_profile_settings.feature
→ features/profile/update_user_preferences.feature
```

**Bad — guessing undecided product rules**

```text
# feedback UP-03 unchecked → inventing "detach on archive" scenarios
→ update_user_preferences.feature with detach+restore rules   ✗ stop at gate
```

**Bad — mixing sources**

```text
Source is docs/requirements/user-profile.md, but new rules are taken from
docs/designs/user-settings-design.md   ✗ pick one source; flag the difference
```

## Out of scope

- Step definitions, fixtures, Playwright runs (`author-acceptance-tests` after Gherkin exists)
- Design specs / HTML prototypes (`/design-ux-prototypes`)
- Product coverage audit as primary goal (`/principal-review qa`)
- Production UI/application code (`gherkin-to-production`)
