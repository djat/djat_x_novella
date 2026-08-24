# cross-bundle-anchor/1.0

Binds two sealed collaboration genesis hashes and pins Pathways Trusted Peering (PTP) normative files so work in `djat_x_novella` and `djat_x_ptp` can be tracked and selectively merged.

## Required fields

| Field | Type | Description |
|-------|------|-------------|
| `schema` | const `cross-bundle-anchor/1.0` | |
| `channel_id` | string | Peering channel identifier |
| `declared_at` | ISO8601 date | |
| `local_genesis` | object | `{ repo, snapshot, bundle_root_hash }` for Novella Pathways Trusted Peering (PTP) anchor (Novella collaboration bundle) |
| `peer_genesis` | object | PTP protocol genesis bundle in `djat_x_ptp` |
| `instance_9_anchor` | object | Document-facet pointer (excluded from `anchor_digest`; live hash in `BUNDLE_SIGNATURE.json`) |
| `ptp_normative` | object | Pinned `djat_x_ptp` refs |
| `interop_facets` | object | Overlay merge posture (see open-media-peering-interop.md) |
| `anchor_digest` | hex sha256 | `digest_obj(record without signatures and anchor_digest)` |
| `signatures` | array | Ed25519 over `anchor_digest` hex (OpenSSL rawin) |

## Digest rule

Canonical JSON: sorted keys, tight separators, same as `ptp_core.digest_obj` in `djat_x_ptp`.

## Verification

```bash
python3 tools/media-bundle/verify_cross_bundle_anchor.py interop/cross-bundle-anchor.yaml
PTP_ROOT=/path/to/djat_x_ptp python3 tools/media-bundle/verify_cross_bundle_anchor.py interop/cross-bundle-anchor.yaml
python3 tools/media-bundle/sign_cross_bundle_anchor.py sign collaboration/20260803-ecosystem-portal/interop/cross-bundle-anchor.yaml
```
