#!/usr/bin/env python3
"""Verify OTIO bundle timeline against aqua-otio-map.yaml."""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

try:
    import opentimelineio as otio
except ImportError:
    print("error: install opentimelineio (pip install opentimelineio)", file=sys.stderr)
    sys.exit(2)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("bundle_root", type=Path)
    args = parser.parse_args()
    root = args.bundle_root.resolve()
    otio_path = root / "timeline/otio/bundle_timeline.otio"
    if not otio_path.is_file():
        print(f"error: missing {otio_path}", file=sys.stderr)
        return 1

    tl = otio.adapters.read_from_file(str(otio_path))
    track = None
    for child in tl.tracks:
        if child.name == "Pathways.Attestations":
            track = child
            break
    if track is None:
        print("error: track Pathways.Attestations not found", file=sys.stderr)
        return 1

    marker_names = {m.name for m in track.markers}
    expected = {"evt_001_genesis", "evt_002_report_authored", "evt_003_otio_anchor"}
    missing = expected - marker_names
    if missing:
        print(f"error: missing markers {sorted(missing)}", file=sys.stderr)
        return 1

    print("otio_verify: OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
