## Purpose of this portal

Turn the Novella × Pathways collaboration into an **Open Media Developer Ecosystem Portal**: a place where engineers, legal counsel, and partners can read a single coherent story about:

- What Novella means by “open source” (distribution + edges, not full-stack MIT)
- How that compares to [OpenReel Video](https://openreel.video/) (open-maximal browser NLE)
- Where [PolyForm](https://polyformproject.org/why-adopt-polyform) fits (cloud SKUs) vs OSI edges vs **Pathways `license_terms`** (process and dataset)
- How [**Mediabunny**](https://mediabunny.dev/) interconnects at a **sovereign partnership** layer (client media spine): shared contracts and attestations, **no repo merge**
- How [**ArtCraft**](https://getartcraft.com/) interconnects at the **generation** layer (open desktop AI video/images, paid compute), with the same Pathways consent model
- How **Pathways** turns Novella’s time-machine into **attributed, editor-owned workflow data** that can feed training and inference without surrendering techniques to a black box

Deployable site: [`/`](/) (`npm run dev --prefix portal`).

---

## Pathways, editorial intelligence, and a media commons training substrate

Novella’s moat is not only the compositor. It is the **editorial decision corpus**: what creators cut, kept, rejected, re-prompted, and licensed at each step. Classic “open source the NLE” does not encode **who owns those decisions** or **what may be learned from them**. Pathways does.

### What gets captured

| Signal | Where it lives | Why it matters for models |
|--------|----------------|---------------------------|
| Cut geometry | OTIO | Structure of edits (shareable interchange) |
| Workflow steps | PathwayRun JSON | Repeatable, attestable recipes |
| Policy | `license_terms`, `consent_scope` on runs/markers | Legal + ethical bounds on reuse |
| Technique lifecycle | Technique commons states | Private draft → discoverable → canon |
| Generative acts | Time-machine + `Render` routing metadata | Which model, which prompt class, which outcome survived edit |

Pathways makes these **first-class artifacts**, not log files buried inside a guarded binary.

### Editors own the data (all of them)

Every editor, studio, and partner can:

1. **Keep** techniques private under `no_redistribution` terms until they choose otherwise  
2. **Publish** discoverable recipes with **attribution_required** and fork rules they set  
3. **Export** consent-scoped bundles where `consent_scope` explicitly permits training, evaluation, or canon merge  
4. **Follow** the same attribution graph into **inference**, so future Novella models honor the same boundaries at generation time  

No single vendor “owns” the methodology layer: **creators retain provenance**. Novella’s role is to **operate the MAM + time-machine** and to **offer orchestration** (storage, generation marketplace) where marginal cost applies, not to confiscate editorial intelligence.

### Training without a data land grab

Novella can improve models from **real edit workflows** only when:

- PathwayRuns and OTIO markers prove **lineage** (which steps produced which outcomes)  
- Export tiers and Aqua attestations prove **integrity** (`sign_bundle.py verify`)  
- `consent_scope` proves **permission** for each class of use (train, eval, redistribute technique, commercial fine-tune)  

That is the basis for a **media commons training substrate**: a pool of **opt-in, attributed, technique-level** contributions, not scraped timelines or silent exfiltration from the guarded core.

### Inference mirrors training policy

The same Pathways graph that gates **export for training** can gate **which techniques and model routes apply** during inference (for example: only runs whose `license_terms` allow commercial use; only generative backends declared in `Ecosystem.Generation.ModelRoutingContract@v1`). Policy travels with the recipe.

See [`../developers/otio-pathway-bridge.md`](../developers/otio-pathway-bridge.md), [`../legal/license-layering.md`](../legal/license-layering.md), and parent bundle technique commons in instance 8.

---

## Novella open-source strategy (June 2026 plan)

Novella Studio is **free, local-first, browser-based**: MAM-first for generative creators, with monetization on **storage and generation** (ArtCraft-shaped: free product, paid compute). The crown jewel is the **editorial decision corpus** captured by the time-machine, not the WebGPU compositor alone.

| Layer | Open? | Role |
|-------|-------|------|
| Local adapters, plugins, interchange (AAF, EDL, FCPXML, **OpenTimelineIO (OTIO)**) | Yes (permissive) | Community long tail |
| Timeline, compositor, data model + time-machine | **Guarded** (small core team, versioned API) | Fragile NLE + dataset capture |
| Cloud storage, generation marketplace, CRDT sync | Closed | Marginal cost + team value |

**Six ports** (`MediaResolver`, `ProjectStore`, `SyncProvider`, `AssetCatalog`, `Auth`, `Render`) define the open/closed seam: one TypeScript frontend, swappable backends.

Novella explicitly **rejects** Diffusion Studio’s move to invite-only **non-commercial** engine licensing. It also **does not** open the three engines to uncontrolled contribution. Monetize **orchestration**: not the editing act.

**Pathways overlay (Novella collaboration bundle):** open edges are strong for GTM; add **attested PathwayRuns**, technique commons, and consent-scoped export so dataset and recipes are not policy-only. That overlay is what connects the time-machine to a **media commons training substrate** (previous section).

---

## Comparable: OpenReel Video

| Dimension | [OpenReel](https://github.com/Augani/openreel-video) (MIT) | Novella (plan) |
|-----------|--------------------------------------------------------------|----------------|
| License | Full stack open | Hybrid: open periphery, guarded core |
| Wedge | CapCut alternative, privacy-first | Generative MAM + edit |
| AI | Timeline agent, BYOM | Every generative model + VELM moat |
| Revenue | Product free | Storage + generation margins |
| Process IP | Not central | Time-machine + rejected alts |
| Stack | WebCodecs, WebGPU, React | Same class + **Mediabunny** client engine |

OpenReel proves the **medium** (browser NLE). Novella competes on **workflow, dataset, and business model**: not on maximum OSS surface area.

---

## Interoperability without substrate merge

Technique and timeline interchange is **portable**; application substrate is **declared, not merged by default**.

| Portable across bundles | Not portable by default |
|---------------------------|-------------------------|
| OpenTimelineIO (OTIO) geometry + aqua map | Novella guarded timeline/compositor/data model |
| PathwayRun JSON + OTIO markers | Novella cloud ports (sync, render, storage) |
| Pathway templates + `license_terms` | OpenReel MIT monolith as single merge target |
| MediaResolver capability attestation | Raw media essence (lockbox / ref_digest only) |

**OpenReel** role: reference MIT **substrate** + proof import of OTIO and techniques (`Ecosystem.Media.Substrate.Declare@v1` → `openreel_mit`).  
**Novella** role: policy, dataset capture, encrypted lockbox exports (`novella_hybrid`).

**Cross-bundle tracking:** [`../interop/cross-bundle-anchor.yaml`](../interop/cross-bundle-anchor.yaml) pins Novella collaboration bundle genesis, Pathways Trusted Peering (PTP) protocol genesis in `djat_x_ptp`, and this ecosystem portal bundle document hash. Operational loop: [`../developers/open-media-peering-interop.md`](../developers/open-media-peering-interop.md) (peer state vectors, divergence matrix, selective merge on `interop_facets` overlay).

**Media Bundle canon:** [`../collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md`](../collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md).

| Substrate class | Typical stack | Pathways Trusted Peering (PTP) overlay posture |
|-----------------|---------------|---------------------|
| `openreel_mit` | OpenReel Video | `substrate_stack` → diverged_opaque |
| `novella_hybrid` | Guarded core + open edges | `substrate_stack` → diverged_opaque |
| `mediabunny_client` | MPL-2.0 decode engine | shareable contract pathways only |

---

## Pathways as third way (summary)

- **Distribution:** classic open source on adapters/plugins/interchange  
- **Sovereignty:** Pathway templates + runs + Aqua + `license_terms` for techniques, consent, export tiers  
- **Interchange:** OTIO for geometry; Pathways for *why*, *under what policy*, and *who owns the workflow data*  
- **Commons:** opt-in, attributed contributions to training and inference, not a silent dataset grab

See parent report Part B, H and [`../legal/license-layering.md`](../legal/license-layering.md).

---

## Mediabunny interconnect (sovereign partnership)

Mediabunny (MPL-2.0) is Novella’s planned **client media engine** behind `MediaResolver`: decode, seek, filmstrips, OPFS chunk cache, instant proxy, draft mux. Novella’s adapter and guarded core remain separate repositories and licenses.

This ecosystem portal bundle ships:

- [`../partners/mediabunny/MEDIABUNNY_BOUNDARY_SPEC.md`](../partners/mediabunny/MEDIABUNNY_BOUNDARY_SPEC.md)
- [`../partners/mediabunny/INVITATION.md`](../partners/mediabunny/INVITATION.md)
- Pathways: `Ecosystem.Media.SegmentUrlContract@v1`, `Partnership.Mediabunny.AttestedBoundary@v1`, `Experience.Partnership.MediabunnyOpenInvitation@v1`
- Hypotheses **H-MEDIA-*** in [`../collaboration-pathways/test/HYPOTHESES.md`](../collaboration-pathways/test/HYPOTHESES.md)

---

## ArtCraft interconnect (generation partnership)

[ArtCraft](https://getartcraft.com/) is a **fast, open desktop app** for AI video and images. Novella’s plan is **ArtCraft-shaped** at the business layer (free product, paid compute) but **Novella-shaped** at the editorial layer (generative MAM, time-machine, guarded browser NLE). The partnership is **comparable to Mediabunny, appropriate to generation**:

| | Mediabunny | ArtCraft |
|---|------------|----------|
| **Layer** | Client media spine (`MediaResolver`) | Generation marketplace (`Render`, routing) |
| **Open wedge** | MPL-2.0 library | Open desktop gen + local GPU |
| **Pathways focus** | Segment URL contract, MPL boundary | Model routing contract, consent for training exports |
| **Merge posture** | Sovereign repos | Sovereign repos |

ArtCraft does not replace Novella’s edit core; it exemplifies how **external gen stacks** plug in while Pathways records **model identity, consent, and technique lineage** for the commons substrate.

This ecosystem portal bundle ships:

- [`../partners/artcraft/ARTCRAFT_BOUNDARY_SPEC.md`](../partners/artcraft/ARTCRAFT_BOUNDARY_SPEC.md)
- [`../partners/artcraft/INVITATION.md`](../partners/artcraft/INVITATION.md)
- Pathways: `Ecosystem.Generation.ModelRoutingContract@v1`, `Partnership.ArtCraft.AttestedBoundary@v1`, `Experience.Partnership.ArtCraftOpenInvitation@v1`
- Hypotheses **H-ART-*** in [`../collaboration-pathways/test/HYPOTHESES.md`](../collaboration-pathways/test/HYPOTHESES.md)

---

## Application Playbooks: Novella Studio + Ella

Instance 8 proved that one Application Playbook can spawn **sibling substrates** (Notes Emergence). Instance 9 packages **Novella Studio** and **Ella** as first-class Application Bundle artifacts:

- [`../novella-applications/APPLICATION_PLAYBOOK_NOVELLA_STUDIO.md`](../novella-applications/APPLICATION_PLAYBOOK_NOVELLA_STUDIO.md)  
- [`../novella-applications/APPLICATION_PLAYBOOK_ELLA.md`](../novella-applications/APPLICATION_PLAYBOOK_ELLA.md)  
- Pathways: `Experience.Novella.StudioApplicationPlaybook@v1`, `Experience.Ella.ApplicationPlaybook@v1`, `Ecosystem.Application.PackagePlaybooks@v1`  
- **IDE core vendor tree:** [`../ide-core-pathways/`](../ide-core-pathways/) (35 pathway templates from legal-services-crew: application install, outside-in anti-slop pipeline, Bros longitudinal marketing, ZTP synthesis boundaries)  
- Longitudinal tracking: `Ecosystem.IDE.TrackVendorSnapshot@v1`, [`../ide-core-pathways/longitudinal-registry.json`](../ide-core-pathways/longitudinal-registry.json)  
- Hypotheses **H-NOV-APP-***, **H-IDE-LONGITUDINAL**

---

## Active proofs (across bundles)

| ID | Bundle | Status |
|----|--------|--------|
| H-NOV-SEAL | Novella collaboration (`20260603-120000`) | Pending Gasper lockbox |
| H-MEDIA-CONTRACT | Ecosystem portal (`20260803-ecosystem-portal`) | Pre-registered |
| H-MEDIA-ATTEST | Ecosystem portal | Pre-registered |
| H-MEDIA-RECIPROCATE | Ecosystem portal | Optional counterparty stub |
| H-MEDIA-BUNDLE | Ecosystem portal | Pre-registered (OTIO inventory closure) |
| H-TPEER-CROSSREF | Ecosystem portal | Pre-registered (CrossBundleAnchor) |
| H-INTEROP-MERGE | Ecosystem portal | Pre-registered (selective Pathways Trusted Peering (PTP) merge) |
| H-OPENREEL-IMPORT | Ecosystem portal | Pre-registered (adapter experiment) |
| H-ART-CONTRACT | Ecosystem portal | Pre-registered (generation routing) |
| H-ART-ATTEST | Ecosystem portal | Pre-registered |
| H-ART-RECIPROCATE | Ecosystem portal | Optional counterparty stub |
| H-ART-CONSENT-EXPORT | Ecosystem portal | Pre-registered (training substrate export) |
| H-NOV-APP-STUDIO | Ecosystem portal | Pre-registered (Novella Studio Application Playbook) |
| H-NOV-APP-ELLA | Ecosystem portal | Pre-registered (Ella Application Playbook) |
| H-IDE-LONGITUDINAL | Ecosystem portal | Pre-registered (IDE core vendor snapshot) |

---

## Verify this bundle

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260803-ecosystem-portal
python3 tools/media-bundle/verify_media_bundle.py collaboration/20260803-ecosystem-portal
```

Parent Novella collaboration bundle:

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260603-120000
```
