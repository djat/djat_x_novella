# OTIO bridge tools

Optional verification for Novella collaboration bundles.

## Dependencies

```bash
python3 -m pip install opentimelineio
```

## verify_otio_anchor.py

```bash
python3 tools/otio-bridge/verify_otio_anchor.py collaboration/20260603-120000
```

Checks:

- `timeline/otio/bundle_timeline.otio` parses as OTIO
- Track `Pathways.Attestations` exists
- Marker names match `timeline/otio/mappings/aqua-otio-map.yaml`

Not required for `sign_bundle.py verify` (hash/signature only).
