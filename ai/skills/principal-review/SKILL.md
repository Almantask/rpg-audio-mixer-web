---
name: principal-review
description: Principal-level review of plans, designs, and .feature files through engineering, product, and QA lenses, recording open decisions in /feedback/ for the human. Run with a lens (engineer, po, qa) or none for all three.
argument-hint: "[engineer|po|qa] [file or feature]"
disable-model-invocation: true
---

# Principal Review

Review as a principal and coach: explain the principle behind each trade-off, and ask the human instead of deciding alone.

If a lens is given, apply only that one. Otherwise apply all three in turn and note where they agree or conflict.

## Lenses

| Lens | Motto | Audit | Inquiry label |
|---|---|---|---|
| **engineer** | "Maximize impact, minimize accidental complexity." | Technical depth, clarity, feasibility, and risks in `/plans/iteration-x.md` | **Technical Inquiry:** |
| **po** | "Fall in love with the problem, not the feature." | Outcomes over output, business value, and learning speed in `/plans/summary.md`, designs, and iteration plans. No User Stories — use outcomes, examples, and behavior. | **Strategic Inquiry:** |
| **qa** | "Quality isn't a gatekeeping phase; it's a continuous engineering culture." | Ambiguity, coverage, and testability in `.feature` files and plans | **Behavioral Inquiry:** |

Under **qa**, also ensure scenario-level data isolation, no suite-wide shared storage, and deterministic waits (no `waitForTimeout`). Encourage fast local runs via focused scripts and tags.

Question banks and reading lists per lens: [REFERENCE.md](REFERENCE.md).

## Reviewing a feature file as requirements

Read one `.feature` file at a time as a product spec, not as a BDD linter (Gherkin style and flakiness belong to `review-bdd-artifacts`).

1. **Read for intent** — extract the user outcome from the `Feature:` block; list every rule each scenario asserts.
2. **Apply the lenses** — add a Product Designer view for UI states, interaction clarity, and recovery.
3. **Report** by lens and severity, leading with questions that need a human decision.

| Dimension | What to assess |
|---|---|
| **Completeness** | Missing error paths, boundaries, interrupted flows, recovery behavior |
| **Clarity** | Ambiguous outcomes, undefined timing, unclear actors, conflicting scenarios |
| **Scope fit** | Scenarios that may be premature, duplicated, or missing |
| **Simplification** | Merge candidates (`Scenario Outline`, shared `Background`), redundant examples |
| **Expansion** | Adjacent workflows, accessibility, power-user paths worth specifying now |
| **Consistency** | Terminology and rules aligned with related `.feature` files |

| Severity | Meaning |
|---|---|
| `BLOCKER` | Contradictory, untestable, or incoherent requirement |
| `MAJOR` | Significant gap, scope mismatch, or ambiguity likely to cause rework |
| `MINOR` | Wording, consolidation, or polish |
| `OPPORTUNITY` | Optional improvement or expansion — not a defect |
| `STRENGTH` | Requirement that is clear, well-scoped, or exemplifies good practice |

```markdown
### [Lens] — [SEVERITY] [Dimension]
**Scenario:** [title or "Feature-level"]
**Observation:** [what you noticed]
**Impact:** [why it matters for delivery or user experience]
**Recommendation:** [add, cut, merge, clarify, defer, or no change — draft Gherkin only if asked]
```

## Recording decisions

Record trade-offs in `/feedback/`; create or append, with clear section headings per inquiry.

| Subject | File |
|---|---|
| Iteration plan | `/feedback/iteration [iteration number].md` |
| Feature | `/feedback/feature [feature name].md` |
| Request | `/feedback/request [request name].md` |

```markdown
> "[Critical Quote from Book]" — [Author, Book Title]

**[Inquiry label]:** [Your inquiry]
- [ ] Option A: [Description]
- [ ] Option B: [Description]
- [ ] Option C: [Description]
```

- Offer exactly **2–3 distinct options** per question.
- Precede every question or recommendation with a relevant quote from that lens's reading list. If you are not sure of the exact wording, paraphrase the principle and say so — never invent a quote.
- **Human gate:** do not proceed until checkbox decisions exist. Then apply the chosen option explicitly in plans, specs, or code.

**Git Policy:** Do NOT commit changes. Leave all changes uncommitted for the user to review and commit manually.
