## Problem

Two editorial stacks (for example Novella hybrid + OpenReel MIT) evolve on separate machines. Git shows file diffs; it does not show that a pathway template assumes a substrate class the other peer has not declared, or that OpenTimelineIO (OTIO) geometry imported cleanly while media essence remains encrypted.

**Pathways Trusted Peering (PTP)** treats position as a **vector across facets**: compares digests, and produces an ordered merge plan. **Media Bundle** adds a sealed, self-describing project encoding with a **mandatory OpenTimelineIO (OTIO) anchor** for every Pathways asset so discovery works across instances without handing over private corpora.

---

## Architecture

```mermaid
flowchart LR
  subgraph instanceA [Novella instance]
    MB_A[MediaBundle seal]
    OTIO_A[project.otio]
    MB_A --> OTIO_A
  end
  subgraph instanceB [OpenReel or second Novella]
    MB_B[MediaBundle or observed git ref]
    OTIO_B[project.otio]
    MB_B --> OTIO_B
  end
  subgraph ptp [djat_x_ptp Pathways Trusted Peering]
    PSV[Peer state vectors]
    DM[Divergence matrix]
    MP[Merge plan]
    PSV --> DM --> MP
  end
  CX[CrossBundleAnchor]
  MB_A --> CX
  MB_B --> CX
  CX --> PSV
```

Digest arithmetic is shared: `sign_bundle.py`, Media Bundle inventory, and `ptp.py` tree digests use the same `rel_path` + tab + SHA-256 rule.

---

## CrossBundleAnchor

File: `interop/cross-bundle-anchor.yaml` (`cross-bundle-anchor/1.0`).

| Field | Purpose |
|-------|---------|
| `local_genesis` | Novella instance **8** `bundle_root_hash` (PTP anchor) |
| `instance_9_anchor` | Ecosystem portal snapshot (document facet only) |
| `peer_genesis` | PTP protocol genesis bundle in `djat_x_ptp` |
| `ptp_normative` | Pinned commit + `ptp.py` content hash |
| `interop_facets` | Selective merge overlay |
| `anchor_digest` + `signatures` | Ed25519 over canonical JSON body |

Verify:

```bash
python3 tools/media-bundle/verify_cross_bundle_anchor.py collaboration/20260803-ecosystem-portal/interop/cross-bundle-anchor.yaml
PTP_ROOT=/path/to/djat_x_ptp python3 tools/media-bundle/verify_cross_bundle_anchor.py collaboration/20260803-ecosystem-portal/interop/cross-bundle-anchor.yaml
```

Sign or refresh after re-seal:

```bash
python3 tools/media-bundle/sign_cross_bundle_anchor.py sign collaboration/20260803-ecosystem-portal/interop/cross-bundle-anchor.yaml --update-instance-9
```

---

## Interop facet overlay

PTP’s nine facets keep **merge order**. Media Bundle adds an overlay for open media:

| Overlay | PTP facet | Default posture | Typical contents |
|---------|-----------|-----------------|------------------|
| `technique_recipes` | `pathway` | shareable selective import | Pathway YAML, `license_terms` |
| `timeline_geometry` | `document` | shareable | OTIO, aqua map, evt JSON |
| `attestation_ledger` | `document` | shareable | PathwayRuns, bundle events |
| `substrate_stack` | (none) | **non-merge** (`diverged_opaque`) | OpenReel MIT vs Novella guarded engines |
| `media_essence` | runtime-like | `ref_digest` / encrypted | Segment refs, lockbox ciphertext hashes |

Declare substrate with `Ecosystem.Media.Substrate.Declare@v1` (`openreel_mit`, `novella_hybrid`, `mediabunny_client`).

---

## Operational loop (two instances)

1. **Assemble** Media Bundle per [`MEDIA_BUNDLE_TECHNIQUE.md`](../collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md); run `verify_media_bundle.py`.
2. **Link** genesis hashes in `CrossBundleAnchor`; sign anchor digest.
3. **Capture state** (consumer repo with PTP submodule): `python3 external/ptp/tools/peering/ptp.py state capture`
4. **Compare**: `python3 external/ptp/tools/peering/ptp.py diff --against <peer>`
5. **Exchange**: `python3 external/ptp/tools/peering/ptp.py exchange open --against <peer>` → PR with `EXCHANGE.yaml`, matrix, plan, `REVIEW.md`
6. **Verify**: `python3 external/ptp/tools/peering/ptp.py exchange verify cx_<id>`
7. **Countersign** counterpart; **execute** merge plan, filter to overlay facets that are shareable; never auto-merge `substrate_stack`.

If the remote peer has not adopted PTP:

```bash
python3 external/ptp/tools/peering/ptp.py state capture --as-peer <peer> --from-ref origin/their-branch
```

Novella repo does **not** ship full `ptp.py` in v1; run the harness from a checkout of `djat_x_ptp` (see [`peering_bridge.py`](https://github.com/djat/djat_x_ptp/blob/main/applications/pathways-trusted-peering/lib/peering_bridge.py): CLI output is what signatures cover).

---

## OpenReel-specific rules

| Portable without Novella binaries | Not portable by default |
|-----------------------------------|-------------------------|
| OTIO cut geometry | Novella timeline/compositor engines |
| PathwayRun JSON + markers | Novella cloud ports (Sync, Render, …) |
| Technique templates + `license_terms` | Whole OpenReel MIT repo as one merge target |
| MediaResolver capability attestation | Raw media essence (use lockbox / ref_digest) |

**H-OPENREEL-IMPORT:** experiment importing OTIO + templates into OpenReel; document adapter gaps as INCONCLUSIVE, not bundle invalid.

---

## Media Bundle verification

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260803-ecosystem-portal
python3 tools/media-bundle/verify_media_bundle.py collaboration/20260803-ecosystem-portal
```

## References

- Pathways Trusted Peering (PTP) protocol: [`djat_x_ptp/peering/PEERING_PROTOCOL.md`](https://github.com/djat/djat_x_ptp/blob/main/peering/PEERING_PROTOCOL.md)
- Media Bundle canon: [`../collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md`](../collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md)
- Signed cross-bundle anchor: [`../interop/cross-bundle-anchor.yaml`](../interop/cross-bundle-anchor.yaml)

---

## Hypotheses

See [`../collaboration-pathways/test/HYPOTHESES.md`](../collaboration-pathways/test/HYPOTHESES.md): **H-MEDIA-BUNDLE**: **H-TPEER-CROSSREF**: **H-INTEROP-MERGE**: **H-OPENREEL-IMPORT**.
