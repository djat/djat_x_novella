# Self-Validating Experiments: Open Media Ecosystem Portal

## H-MEDIA-CONTRACT, MediaResolver describable as Pathways

**Investigation status:** not_run  
**Effort:** S  
**Pathway:** `Ecosystem.Media.SegmentUrlContract@v1`  
**Spec:** [`../../developers/media-resolver-contract.md`](../../developers/media-resolver-contract.md)

### Hypothesis

Novella `MediaResolver` behavior is describable as Pathway steps that reference Mediabunny capabilities **without** forking MPL source into Novella guarded core.

### Success criteria

1. `resolver-capabilities.yaml` (or equivalent) lists Mediabunny package version + API features used  
2. Steps in `Ecosystem.Media.SegmentUrlContract@v1` map 1:1 to adapter responsibilities in boundary spec  
3. No MPL-licensed file content copied into Pathway YAML bodies  

### Falsifiers

- Contract steps require embedding proprietary Mediabunny source in templates  
- Resolver behavior cannot be expressed without conflating Novella core with library internals  

---

## H-MEDIA-ATTEST, Minimal export verifies offline

**Investigation status:** not_run  
**Effort:** M  
**Pathway:** `Partnership.Mediabunny.AttestedBoundary@v1`

### Hypothesis

A minimal export (OTIO + run ledger + resolver capability manifest) verifies offline under `sign_bundle.py verify`.

### Success criteria

1. `python3 tools/collaboration-bundle/sign_bundle.py verify <folder>` → OK  
2. OTIO parses; pathway-runs present for claimed integration steps  
3. Capability manifest pins Mediabunny semver  

### Falsifiers

- Manifest disagrees with pathway template steps  
- Verify OK but OTIO markers missing `consent_scope` when export policy claims consent-bound  

---

## H-MEDIA-RECIPROCATE, Optional Mediabunny stub bundle (optional)

**Investigation status:** not_run  
**Effort:** S  
**Pathway:** `Experience.Partnership.MediabunnyOpenInvitation@v1`  
**Blocking on:** Mediabunny maintainers (optional)

### Hypothesis

Mediabunny maintainer may return a stub bundle acknowledging contract + sponsor/integration intent without product merge.

### Success criteria

1. Reciprocal folder verifies with `sign_bundle.py verify`  
2. References `Partnership.Mediabunny.AttestedBoundary@v1` by template id  
3. Explicit non-merge statement in human-readable README  

### Falsifiers

- Stub bundle claims co-ownership of Novella core or Mediabunny copyright  

---

## H-MEDIA-BUNDLE, OTIO inventory closure

**Investigation status:** not_run  
**Effort:** M  
**Pathway:** `Ecosystem.Media.Timeline.AnchorAllPathways@v1`  
**Canon:** [`../canon/MEDIA_BUNDLE_TECHNIQUE.md`](../canon/MEDIA_BUNDLE_TECHNIQUE.md)

### Hypothesis

`verify_media_bundle.py` passes iff every manifest-listed Pathways asset is anchored on `timeline/otio/project.otio` and the collaboration seal verifies.

### Success criteria

1. `python3 tools/media-bundle/verify_media_bundle.py collaboration/20260803-ecosystem-portal` → OK  
2. `collaboration-manifest.yaml` declares `bundle_kind: media`  
3. No orphan pathway template in `*-pathways/pathways-index.yaml`  

### Falsifiers

- Any listed asset missing from OTIO markers  
- Verify OK but marker carries raw media bytes metadata  

---

## H-TPEER-CROSSREF, CrossBundleAnchor genesis alignment

**Investigation status:** not_run  
**Effort:** S  
**Pathway:** `Ecosystem.Peering.CrossBundleLink@v1`  
**Artifact:** [`../../interop/cross-bundle-anchor.yaml`](../../interop/cross-bundle-anchor.yaml)

### Hypothesis

Signed `CrossBundleAnchor` genesis hashes match live `BUNDLE_SIGNATURE.json` on the Novella collaboration bundle, this ecosystem portal bundle, and PTP protocol genesis in `djat_x_ptp` at pinned snapshots.

### Success criteria

1. `verify_cross_bundle_anchor.py` → OK with `PTP_ROOT` set (or sibling checkout)  
2. `anchor_digest` verifies with bundle signing key  
3. `ptp.py` content pin matches `djat_x_ptp` at pinned commit (when checkout available)  

### Falsifiers

- Anchor lists stale `bundle_root_hash` after re-seal  
- Signature verifies but genesis mismatch undetected  

---

## H-INTEROP-MERGE, Selective Pathways Trusted Peering (PTP) merge preserves substrate

**Investigation status:** not_run  
**Effort:** L  
**Pathway:** `Peering.Merge.Plan@v1` / `Peering.Merge.Execute@v1` in `djat_x_ptp` (by reference)

### Hypothesis

A merge plan importing only `technique_recipes` and `timeline_geometry` leaves `substrate_stack` diverged while repository remains coherent.

### Success criteria

1. Divergence matrix shows `substrate_stack` non-aligned after selective execute  
2. No shareable facet publishes media essence paths  
3. Post-merge `verify_media_bundle.py` OK on receiving snapshot  

### Falsifiers

- Substrate facet fast-forwarded without bilateral agreement  
- Essence leaked at shareable visibility in PSV redaction  

---

## H-OPENREEL-IMPORT, OTIO + techniques without Novella binaries

**Investigation status:** not_run  
**Effort:** M  
**Pathway:** `Ecosystem.Media.Substrate.Declare@v1` (`openreel_mit`)

### Hypothesis

OpenReel instance can consume exported OTIO + pathway YAML without Novella engine binaries.

### Success criteria

1. Documented import steps and adapter boundaries  
2. Import succeeds for geometry + templates OR gaps recorded with INCONCLUSIVE status  

### Falsifiers

- Import requires Novella guarded engine artifacts not declared in export tier  

---

## H-ART-CONTRACT, Generation routing describable as Pathways

**Investigation status:** not_run  
**Effort:** S  
**Pathway:** `Ecosystem.Generation.ModelRoutingContract@v1`  
**Spec:** [`../../partners/artcraft/ARTCRAFT_BOUNDARY_SPEC.md`](../../partners/artcraft/ARTCRAFT_BOUNDARY_SPEC.md)

### Hypothesis

Novella `Render` / marketplace routing to backends such as [ArtCraft](https://getartcraft.com/) is describable as Pathway steps with model metadata and `consent_scope` refs **without** embedding vendor source in templates.

### Success criteria

1. `generation-capabilities.yaml` (or equivalent) pins backend version + model IDs used  
2. Steps in `Ecosystem.Generation.ModelRoutingContract@v1` map to boundary spec responsibilities  
3. OTIO markers can reference PathwayRun IDs for generative events  

### Falsifiers

- Routing contract requires proprietary ArtCraft source in YAML bodies  
- Generative events cannot be anchored without breaking consent model  

---

## H-ART-ATTEST, Minimal generative export verifies offline

**Investigation status:** not_run  
**Effort:** M  
**Pathway:** `Partnership.ArtCraft.AttestedBoundary@v1`

### Hypothesis

A minimal export (OTIO + run ledger + generation capability manifest) verifies offline under `sign_bundle.py verify`.

### Success criteria

1. `python3 tools/collaboration-bundle/sign_bundle.py verify <folder>` → OK  
2. OTIO parses; pathway-runs present for claimed routing steps  
3. Manifest pins ArtCraft or backend semver  

### Falsifiers

- Verify OK but markers missing `consent_scope` when export claims training-bound data  

---

## H-ART-RECIPROCATE, Optional ArtCraft stub bundle (optional)

**Investigation status:** not_run  
**Effort:** S  
**Pathway:** `Experience.Partnership.ArtCraftOpenInvitation@v1`  
**Blocking on:** ArtCraft maintainers (optional)

### Hypothesis

ArtCraft may return a stub reciprocal bundle acknowledging generation routing intent without merging repos.

### Success criteria

1. Stub bundle verifies under `sign_bundle.py verify`  
2. References this invitation channel and boundary spec hash  

### Falsifiers

- Reciprocation requires Novella to open guarded core sources  

---

## H-ART-CONSENT-EXPORT, Training substrate export respects editor ownership

**Investigation status:** not_run  
**Effort:** M  
**Pathway:** `Ecosystem.Generation.ModelRoutingContract@v1` + OTIO bridge  
**Canon:** [`../../executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md`](../../executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md) (media commons section)

### Hypothesis

An export tier labeled for training includes only runs whose `consent_scope` and `license_terms` allow learning; attribution fields survive bundle verify and map to OTIO markers.

### Success criteria

1. Export bundle rejects inclusion of runs without training consent  
2. Attribution / `license_terms` present on every contributed PathwayRun in the export manifest  
3. Documented inference rule: model routing consults same terms for equivalent technique IDs  

### Falsifiers

- Training export possible without explicit consent markers  
- Attribution stripped at verify time  

---

## H-NOV-APP-STUDIO, Novella Studio Application Playbook packages

**Investigation status:** not_run  
**Effort:** M  
**Pathway:** `Experience.Novella.StudioApplicationPlaybook@v1`  
**Artifact:** [`../../novella-applications/APPLICATION_PLAYBOOK_NOVELLA_STUDIO.md`](../../novella-applications/APPLICATION_PLAYBOOK_NOVELLA_STUDIO.md)

### Hypothesis

Novella Studio editorial journeys (instance 8) plus instance 9 packaging pathway assemble a valid Application Bundle manifest that `Pathways.Application.VerifyBundleInstall@v1` can track longitudinally when vendored IDE install templates are present.

### Success criteria

1. `novella-applications/PACKAGE.yaml` lists all playbook files  
2. Playbook references parent `novella-pathways` journeys without hash conflict  
3. Vendor manifest verify OK for `ide-core-pathways`  

### Falsifiers

- Playbook steps require embedding guarded engine source in YAML  
- Install tracking cannot resolve vendored template IDs  

---

## H-NOV-APP-ELLA, Ella Application Playbook packages

**Investigation status:** not_run  
**Effort:** M  
**Pathway:** `Experience.Ella.ApplicationPlaybook@v1`  
**Artifact:** [`../../novella-applications/APPLICATION_PLAYBOOK_ELLA.md`](../../novella-applications/APPLICATION_PLAYBOOK_ELLA.md)

### Hypothesis

Ella agent orchestration can be encoded as an Application Playbook composing vendored ZTP synthesis and provenance pathways without merging Ella and Studio repos.

### Success criteria

1. Playbook documents ZTP + outside-in pipeline composition  
2. `Experience.Ella.ApplicationPlaybook@v1` invokes only templates present in `ide-core-pathways/longitudinal-registry.json`  
3. Co-packaging via `Ecosystem.Application.PackagePlaybooks@v1` references both playbooks  

### Falsifiers

- Orchestration steps cannot be expressed without non-vendored IDE-only modules  
- Ella playbook implies exclusive gen backend (conflicts with ArtCraft routing contract)  

---

## H-IDE-LONGITUDINAL, IDE vendor snapshot tracks upstream drift

**Investigation status:** not_run  
**Effort:** S  
**Pathway:** `Ecosystem.IDE.TrackVendorSnapshot@v1`  
**Manifest:** [`../../ide-core-pathways/upstream-manifest.json`](../../ide-core-pathways/upstream-manifest.json)

### Hypothesis

`tools/ide-core/verify_vendor_manifest.py` detects any byte drift in vendored IDE pathways relative to pinned SHAs; longitudinal registry records snapshot metadata for re-pin events.

### Success criteria

1. Verify returns OK on clean tree  
2. Single-byte edit to any vendored pathway fails verify  
3. `pathway-runs/pr_ec9_ide_core_vendor_genesis.json` references manifest path  

### Falsifiers

- Manifest omits pathways present on disk  
- Longitudinal registry template list disagrees with manifest artifact set  

---

## Cross-reference, Novella collaboration bundle

Primary Novella product proof **H-NOV-SEAL** remains in [`../../../20260603-120000/collaboration-pathways/test/HYPOTHESES.md`](../../../20260603-120000/collaboration-pathways/test/HYPOTHESES.md).
