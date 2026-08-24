# ArtCraft ↔ Novella attested boundary

## Principle

**Interconnect, not merge.** Each party keeps its repository, trademark, and license. Integration is defined by **generation routing contracts**, **consent-scoped PathwayRuns**, and **attested export tiers**: not shared ownership of models, weights, or editorial cores.

---

## Responsibility split

| Concern | [ArtCraft](https://getartcraft.com/) (open desktop gen) | Novella |
|---------|--------------------------------------------------------|---------|
| Local fast AI video/image generation UX | Primary product surface | May invoke via `Render` / marketplace ports |
| Model packs, GPU scheduling, desktop pipeline | ArtCraft stack | Swappable backend behind port |
| Generative preview in timeline | Out of scope (product choice) | Guarded compositor + MAM |
| Editorial decision corpus (time-machine) | Optional export with consent | Primary capture + policy |
| OTIO / PathwayRuns / `license_terms` | Consumes or co-signs exports | Edit spine + sovereignty layer |
| Cloud billing for compute | ArtCraft commercial model | Novella storage + generation margins |

---

## Contract surface: generation routing

Novella’s plan defines **`Render`** (and related marketplace ports) as the seam where **model execution** leaves the guarded core. ArtCraft-compatible routing should specify:

- Which **model IDs** and **API versions** were used per generative clip  
- **Local vs cloud** execution and **billing attribution** (without exposing private keys in OTIO)  
- **Consent tier** for whether outputs and prompts may enter training exports (`consent_scope` on PathwayRun markers)  
- **Technique lineage**: which editor-authored recipe (Pathway template + run) produced a variant  

Pathway **`Ecosystem.Generation.ModelRoutingContract@v1`** describes this behavior without embedding ArtCraft source.

---

## Training and inference (editor-owned data)

Pathways encodes **who may learn from what**:

| Artifact | Typical role |
|----------|----------------|
| PathwayRun JSON | Immutable record of workflow steps + `license_terms` |
| OTIO markers | Link cuts/generative events to runs and `consent_scope` |
| Technique commons states | Private → discoverable → canon, with attribution |
| Export bundle | Opt-in package for Novella or third-party training, still signed |

**Editors retain ownership** of their techniques and decision traces. Attribution and `license_terms` **follow** contributed material into **training and inference** so future Novella models can respect the same boundaries (allow, deny, revenue share, canon-only).

ArtCraft does not need to adopt Novella’s full MAM to **co-sign** exports that include generative steps performed in ArtCraft when editors opt in.

---

## Attestation artifact (H-ART-ATTEST)

A minimal integration proof may contain:

- `project.otio` (geometry + generative event markers)  
- `pathway-runs/` referencing `Ecosystem.Generation.ModelRoutingContract@v1`  
- `generation-capabilities.yaml` (ArtCraft version, models used, routing mode)  

Must verify: `python3 tools/collaboration-bundle/sign_bundle.py verify <folder>`

---

## Non-goals

- Novella does not require ArtCraft to open its full model catalog or weights  
- ArtCraft does not require Novella to open guarded timeline/compositor engines  
- No exclusive partnership implied; other gen backends may satisfy the same contract  
