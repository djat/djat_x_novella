#!/usr/bin/env python3
"""Verify ide-core-pathways vendor tree matches upstream-manifest.json pins."""

from __future__ import annotations

import hashlib
import json
import sys
from pathlib import Path


def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main() -> int:
    if len(sys.argv) != 2:
        print(f"usage: {sys.argv[0]} <ide-core-pathways-dir>", file=sys.stderr)
        return 2
    root = Path(sys.argv[1])
    manifest_path = root / "upstream-manifest.json"
    if not manifest_path.is_file():
        print(f"missing {manifest_path}", file=sys.stderr)
        return 1
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    errors = []
    for entry in manifest.get("artifacts") or []:
        rel = entry.get("bundle_path")
        expected = entry.get("sha256")
        if not rel or not expected:
            continue
        path = root / rel
        if not path.is_file():
            errors.append(f"missing file: {rel}")
            continue
        actual = sha256_file(path)
        if actual != expected:
            errors.append(f"hash mismatch: {rel}")
    if errors:
        for e in errors:
            print(e, file=sys.stderr)
        return 1
    print(
        f"OK: {len(manifest.get('artifacts') or [])} artifacts @ "
        f"{manifest.get('upstream_commit', '')[:12]}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
