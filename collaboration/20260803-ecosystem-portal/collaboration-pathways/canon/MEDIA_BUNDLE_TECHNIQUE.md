# Media Bundle Technique: Canonical Pathways Encoding (v1)

## 0. What this adds

A **Media Bundle** is a Collaboration Bundle that declares `bundle_kind: media` and satisfies **OpenTimelineIO (OTIO) completeness**: every Pathways asset the manifest claims is anchored on a project-class OTIO timeline. It may carry **encrypted** project essence (lockbox) while remaining **self-describing** for discovery and **cross-bundle linked** to Pathways Trusted Peering (PTP) in `djat_x_ptp` for selective merge across facets, without merging application repos or handing over private corpora.

---

## 1. Inheritance from Collaboration Bundle

Media Bundles inherit:

- Dated convergence snapshot, verbatim copy, link rewrite, `CONTENT_MANIFEST` + Ed25519 `bundle_root_hash`
- Self-describing technique provenance (`Pattern.CollaborationBundle.SelfDescribing`)
- Investigation hypotheses and explicit bundle fate

Additional requirements:

| Requirement | Mechanism |
|-------------|-----------|
| Media kind | `collaboration-manifest.yaml` → `bundle_kind: media` |
| OTIO anchor | `timeline/otio/project.otio` (or dual-file roles in `timeline-manifest.yaml`) |
| Inventory closure | Every listed pathway template, PathwayRun, and Aqua event appears on the anchor track |
| Interop | `interop/cross-bundle-anchor.yaml` pins genesis hashes + PTP normative refs |
| Optional encryption | GASPER lockbox layout; ciphertext hashes in manifest; keys never in bundle |

---

## 2. Visibility ladder (PTP-aligned)

Mapped from PTP §2 for open-media exchange:

| Class | PTP analogue | Media Bundle rule |
|-------|--------------|-------------------|
| Shareable | repo facets `pathway`, `document` | Pathway YAML, OTIO, evt JSON, signed attestations |
| ref_digest | runtime `corpus` ceiling | Media segment refs, asset IDs, per-item digests, no essence |
| digest_only | runtime `analysis` | Aggregate counts only when gated |
| Encrypted | explicit lockbox | Ciphertext paths; optional exclusion from default seal scope |

Runtime media essence never appears inside OTIO markers, only references and content hashes for shareable bytes.

---

## 3. Directory layout (extension)

```
collaboration/YYYYMMDD-HHMMSS/
  collaboration-manifest.yaml       # bundle_kind: media
  interop/
    cross-bundle-anchor.yaml          # cross-repo genesis + PTP pins
    cross-bundle-anchor.schema.md     # schema doc
  timeline/
    timeline-manifest.yaml
    events/evt_*.json
    otio/
      project.otio                    # mandatory anchor track
      mappings/aqua-otio-map.yaml
      schemas/Novella.PathwayRunAnchor.v1.1.schema.json
  pathway-runs/
    index.yaml
    pr_*.json
  ecosystem-pathways/               # or domain *-pathways/
  attestations/
    CONTENT_MANIFEST.yaml
    BUNDLE_SIGNATURE.json
  ENCRYPTION.md                       # when lockbox present
```

Instance 9 uses this layout as a **reference encoding** (portal + interop docs; no encrypted essence in v1).

---

## 4. Pathways formalization

| Pathway | Role |
|---------|------|
| `Ecosystem.Media.Bundle.ExtendCollaboration@v1` | Declare media kind, encryption policy, OTIO gate |
| `Ecosystem.Media.Timeline.AnchorAllPathways@v1` | Build and verify OTIO inventory closure |
| `Ecosystem.Media.Substrate.Declare@v1` | Substrate class for OpenReel vs Novella vs Mediabunny |
| `Ecosystem.Peering.CrossBundleLink@v1` | Emit/sign `CrossBundleAnchor` |
| `Peering.*@v1` in `djat_x_ptp` (by reference) | State capture, divergence, merge plan, execute |

Pattern: `Pattern.MediaBundle.OTIOCompleteness`.

---

## 5. Cross-bundle cryptography

Digest arithmetic matches `sign_bundle.py` and `ptp_core.tree_digest` / `digest_obj` in `djat_x_ptp`. A peer state vector anchors `genesis_bundle_root_hash`; `CrossBundleAnchor` binds Novella collaboration bundle genesis, this ecosystem portal bundle document hash, and PTP protocol genesis in `djat_x_ptp`.

Selective merge uses PTP merge plans filtered by `interop_facets` overlay (technique_recipes, timeline_geometry, attestation_ledger shareable; substrate_stack non-merge; media_essence ref_digest or encrypted).

---

## 6. Verification

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260803-ecosystem-portal
python3 tools/media-bundle/verify_media_bundle.py collaboration/20260803-ecosystem-portal
python3 tools/media-bundle/verify_cross_bundle_anchor.py collaboration/20260803-ecosystem-portal/interop/cross-bundle-anchor.yaml
```

PTP exchanges verify from a `djat_x_ptp` checkout: `python3 tools/peering/ptp.py exchange verify cx_<id>` (consumer repos may use `external/ptp/tools/peering/ptp.py`).
