# Self-Validating Experiments — Novella × Pathways

**Bundle channel:** djat-novella-20260603  
**Hypothesis registry:** pre-registered  
**Reciprocation:** required (H-NOV-SEAL lockbox)  
**Bundle lifecycle:** ASSEMBLED

*Proof index:* [`../../proof-results/index.yaml`](../../proof-results/index.yaml)

---

## H-NOV-SEAL — Gasper edit-session cryptographic lockbox (primary)

**Investigation status:** design_pending  
**Effort:** M (product + one edit session)  
**Pathway:** [`Experience.Novella.SealEditingSession@v1`](../../novella-pathways/pathways/Experience.Novella.SealEditingSession.v1.yaml)  
**Spec:** [`../../assets/validation-proof/GASPER_LOCKBOX_SPEC.md`](../../assets/validation-proof/GASPER_LOCKBOX_SPEC.md)  
**Blocking on:** Gasper Chiaramonte / Novella

### Hypothesis

A Novella editing session can be exported as a self-verifying bundle where OTIO geometry, PathwayRuns, and dynamic `license_terms` cohabit one `bundle_root_hash`, enabling discover/merge/follow without exposing raw media.

### Success criteria

1. `python3 tools/collaboration-bundle/sign_bundle.py verify <reciprocal-folder>` → OK  
2. `project.otio` (or equivalent) parses as valid OTIO  
3. Every claimed edit has `pathway-runs/pr_*.json`  
4. Aqua events ↔ OTIO markers per `aqua-otio-map.yaml`  
5. ≥1 `Editorial.Technique.*` with genre guardrails  
6. Optional encryption documented if used  

### Falsifiers

- OTIO marker metadata disagrees with evt JSON hashes  
- Missing PathwayRun for documented edit  
- `license_terms` stripped on fork without Aqua violation  

### Why this seals the collaboration

Proves the third way in product: not open-sourcing the compositor, but shipping **attested editorial process** interoperable with OTIO and Pathways commons.

---

## H-NOV-1 — OTIO marker round-trip

**Investigation status:** not_run  
**Effort:** XS  
**Pathway:** `Editorial.Timeline.AnchorPathwayRun@v1`

Recompute content hash of OTIO marker subtree; confirm match in evt JSON and mapping YAML.

**Success:** All three evt markers in `bundle_timeline.otio` match `aqua-otio-map.yaml`.

---

## H-NOV-2 — Technique commons fork lineage

**Investigation status:** not_run  
**Effort:** S  
**Pathway:** `Editorial.Technique.Register@v1`

Simulate fork of `Editorial.Technique.Frankenbits@v1`; confirm `parent_pathway_id` and `license_terms` survive in stub manifest.

**Success:** Fork manifest documents attribution_required + fork lineage fields.

---

## H-NOV-3 — Audience behavior upstream link

**Investigation status:** not_run  
**Effort:** S  
**Pathway:** `Audience.Behavior.Record@v1`

Draft example `pathway_run_sources` JSON linking `pr_view_*` → `pr_edit_*` → technique template.

**Success:** Example validates against schema in NOVELLA_PATHWAYS_THIRD_WAY_REPORT Part H.

---

*Additional Collaboration.* hypotheses from canon apply to bundle verify/seal mechanics (H-PC-* pattern).*
