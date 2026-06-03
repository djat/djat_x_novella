# Timeline verification — Aqua + OpenTimelineIO

## 1. Bundle integrity

From repository root:

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260603-120000
```

## 2. Aqua events

For each row in `timeline/timeline-manifest.yaml`, confirm the JSON file exists and parses.

## 3. OTIO parallel timeline

Optional (requires PyPI `opentimelineio`):

```bash
python3 tools/otio-bridge/verify_otio_anchor.py collaboration/20260603-120000
```

Manual check: open `timeline/otio/bundle_timeline.otio` and confirm track `Pathways.Attestations` has markers named `evt_001_genesis`, `evt_002_report_authored`, `evt_003_otio_anchor`.

## 4. Aqua ↔ OTIO mapping

Compare `timeline/otio/mappings/aqua-otio-map.yaml` entries to marker `metadata.aqua.bundle_event_id` in the OTIO file.

## 5. PathwayRun anchors (H-NOV-SEAL and beyond)

For reciprocal edit bundles, each `evt_*` that references `pathway_run_id` must have a matching `pathway-runs/pr_*.json` and OTIO marker metadata per `timeline/otio/schemas/Novella.PathwayRunAnchor.schema.json`.
