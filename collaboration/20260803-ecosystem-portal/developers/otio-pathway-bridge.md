# OTIO ↔ Pathways bridge

## Division of labor

| Layer | Standard | Holds |
|-------|----------|--------|
| Editorial geometry | [OpenTimelineIO](https://opentimeline.io/) | Tracks, clips, cuts, `RationalTime` |
| Collaboration events | Aqua + bundle timeline | Bundle narrative, seals |
| Policy & recipes | Pathways | Templates, runs, `license_terms`, gates |

**Edit spine (Pathways)** vs **media spine (references)** matches Novella architecture: Pathways owns *why and under what policy*; OTIO owns *where cuts sit in time*.

---

## Media Bundle anchor (ecosystem portal bundle)

Media Bundles require **`timeline/otio/project.otio`** with track `Pathways.MediaAnchor` (or role declared in `timeline-manifest.yaml`). **Inventory closure:** every PathwayRun, pathway template in `*-pathways/pathways-index.yaml`, and Aqua event in `timeline/timeline-manifest.yaml` must link from a marker (`novella.pathway_run_id`, `novella.pathway_template_id`, or `aqua.bundle_event_id`).

Optional v1.1 metadata: `novella.bundle_rel_path`, `novella.content_sha256` (must match `CONTENT_MANIFEST` when shareable).

Peering interop: [`open-media-peering-interop.md`](open-media-peering-interop.md).

---

## Dual timeline pattern (Novella collaboration bundle)

Track `Pathways.Attestations` in `bundle_timeline.otio` carries markers linked to:

- `timeline/events/evt_*.json` (Aqua bundle events)  
- `pathway-runs/pr_*.json` (PathwayRun ledger)  
- Mapping file `timeline/otio/mappings/aqua-otio-map.yaml`

Verifier checks marker names, hashes, and schema fields.

---

## OTIO marker metadata (Novella anchor)

From `Novella.PathwayRunAnchor.schema.json` (conceptual fields):

- `novella.pathway_run_id`, links clip/edit events to run JSON  
- `aqua.bundle_event_id`, cross-bundle event reference  
- `consent_scope`, export/training boundary when present  
- `license_terms_ref`, pointer to template `license_terms` revision  

Media bytes stay **out** of OTIO; references only.

---

## Export tiers

| Artifact | Typical license | Pathways |
|----------|-----------------|----------|
| `project.otio` | Interchange / project policy | Markers + optional consent |
| PathwayRun JSON | Template `license_terms` | Full process record |
| Signed bundle | N/A | `bundle_root_hash` + Aqua |

Instance 9 **H-MEDIA-ATTEST** adds `resolver-capabilities.yaml` beside OTIO + runs for integration proofs.

---

## Implementation checklist

1. Every claimed edit has `pathway-runs/pr_*.json` (H-NOV-SEAL criteria)  
2. OTIO marker metadata agrees with evt JSON per mapping YAML  
3. Fork simulation: stripping `license_terms` should surface Aqua violation flags (H-NOV-2 pattern)  
4. MediaResolver contract attestation separate from cut geometry (H-MEDIA-CONTRACT)

---

## Tools

```bash
python3 tools/otio-bridge/verify_otio_anchor.py collaboration/20260603-120000/timeline/otio/bundle_timeline.otio
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260803-ecosystem-portal
python3 tools/media-bundle/verify_media_bundle.py collaboration/20260803-ecosystem-portal
```
