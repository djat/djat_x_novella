#!/usr/bin/env python3
"""Verify a Media Bundle: seal, OTIO anchor, inventory closure."""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

from _bundle_io import load_file


def collect_inventory(bundle_root: Path) -> set[str]:
    inv: set[str] = set()

    tl_manifest = bundle_root / "timeline/timeline-manifest.yaml"
    if tl_manifest.is_file():
        data = load_file(tl_manifest)
        for ev in data.get("events") or []:
            if isinstance(ev, dict) and ev.get("id"):
                inv.add(ev["id"])

    events_dir = bundle_root / "timeline/events"
    if events_dir.is_dir():
        for p in events_dir.glob("evt_*.json"):
            inv.add(p.stem)

    pr_index = bundle_root / "pathway-runs/index.yaml"
    if pr_index.is_file():
        text = pr_index.read_text(encoding="utf-8")
        for line in text.splitlines():
            s = line.strip()
            if s.startswith("- id:"):
                inv.add(s.split(":", 1)[1].strip())
            elif s.startswith("id:") and "pr_" in s:
                inv.add(s.split(":", 1)[1].strip())

    for index_path in (
        bundle_root / "mediabunny-pathways/pathways-index.yaml",
        bundle_root / "ecosystem-pathways/pathways-index.yaml",
    ):
        if not index_path.is_file():
            continue
        text = index_path.read_text(encoding="utf-8")
        for line in text.splitlines():
            s = line.strip()
            if s.startswith("- ") and "@" in s:
                inv.add(s[2:].strip())

    return inv


def collect_otio_links(bundle_root: Path) -> set[str]:
    manifest = bundle_root / "timeline/timeline-manifest.yaml"
    otio_rel = "timeline/otio/project.otio"
    track_name = "Pathways.MediaAnchor"
    if manifest.is_file():
        data = load_file(manifest)
        roles = data.get("roles") or {}
        if isinstance(roles, dict):
            otio_rel = roles.get("project_anchor") or otio_rel
            track_name = roles.get("attestation_track") or track_name

    otio_path = bundle_root / otio_rel
    if not otio_path.is_file():
        raise FileNotFoundError(otio_path)

    tl = json.loads(otio_path.read_text(encoding="utf-8"))
    track = None
    stack = tl.get("tracks") or {}
    for child in stack.get("children") or []:
        if child.get("name") == track_name:
            track = child
            break
    if track is None:
        raise ValueError(f"track {track_name} not found")

    linked: set[str] = set()
    for marker in track.get("markers") or []:
        meta = marker.get("metadata") or {}
        if meta.get("aqua.bundle_event_id"):
            linked.add(str(meta["aqua.bundle_event_id"]))
        if meta.get("novella.pathway_run_id"):
            linked.add(str(meta["novella.pathway_run_id"]))
        if meta.get("novella.pathway_template_id"):
            linked.add(str(meta["novella.pathway_template_id"]))
        if meta.get("novella.pathway_template") and not meta.get("novella.pathway_template_id"):
            linked.add(str(meta["novella.pathway_template"]))

    mapping_path = bundle_root / "timeline/otio/mappings/aqua-otio-map.yaml"
    if mapping_path.is_file():
        mapping = load_file(mapping_path)
        marker_names = {m.get("name") for m in track.get("markers") or []}
        for entry in mapping.get("entries") or []:
            if not isinstance(entry, dict):
                continue
            name = entry.get("otio_marker_name")
            if name and name not in marker_names:
                raise ValueError(f"mapping references missing marker {name}")

    return linked


def verify_bundle_seal(repo_root: Path, bundle_rel: Path) -> None:
    sign = repo_root / "tools/collaboration-bundle/sign_bundle.py"
    proc = subprocess.run(
        ["python3", str(sign), "verify", str(bundle_rel)],
        cwd=str(repo_root),
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip() or proc.stdout.strip() or "bundle verify failed")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("bundle_root", type=Path, help="Path to collaboration snapshot")
    parser.add_argument(
        "--skip-seal",
        action="store_true",
        help="Skip sign_bundle verify (useful while assembling)",
    )
    args = parser.parse_args()
    bundle_root = args.bundle_root.resolve()

    manifest_path = bundle_root / "collaboration-manifest.yaml"
    if manifest_path.is_file():
        manifest = load_file(manifest_path)
        bundle_block = manifest.get("bundle") or {}
        kind = manifest.get("bundle_kind") or (
            bundle_block.get("bundle_kind") if isinstance(bundle_block, dict) else None
        )
        if kind and kind != "media":
            print(f"warn: bundle_kind is {kind!r}, expected 'media'", file=sys.stderr)

    if not args.skip_seal:
        repo_root = bundle_root
        for _ in range(6):
            if (repo_root / "tools/collaboration-bundle/sign_bundle.py").is_file():
                break
            repo_root = repo_root.parent
        else:
            print("error: could not find tools/collaboration-bundle/sign_bundle.py", file=sys.stderr)
            return 1
        try:
            bundle_rel = bundle_root.relative_to(repo_root)
        except ValueError:
            bundle_rel = bundle_root
        verify_bundle_seal(repo_root, bundle_rel)

    try:
        inventory = collect_inventory(bundle_root)
        linked = collect_otio_links(bundle_root)
    except Exception as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1

    missing = inventory - linked
    if missing:
        print(f"error: OTIO inventory gap: {sorted(missing)}", file=sys.stderr)
        print(f"  inventory ({len(inventory)}): {sorted(inventory)}", file=sys.stderr)
        print(f"  linked ({len(linked)}): {sorted(linked)}", file=sys.stderr)
        return 1

    cap = bundle_root / "developers/resolver-capabilities.yaml"
    if not cap.is_file():
        print("note: resolver-capabilities.yaml absent (optional H-MEDIA-ATTEST)", file=sys.stderr)

    print("media_bundle_verify: OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
