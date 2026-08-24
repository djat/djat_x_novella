#!/usr/bin/env python3
"""Parse Ed25519 signatures block from cross-bundle-anchor.yaml (stdlib)."""

from __future__ import annotations

import re
from pathlib import Path


def parse_signatures(text: str) -> list[dict]:
    """Extract signature entries from the YAML signatures section."""
    out: list[dict] = []
    if re.search(r"^signatures:\s*\[\]\s*$", text, flags=re.M):
        return out
    block = re.search(r"^signatures:\s*\n((?:  .+\n)+)", text, flags=re.M)
    if not block:
        return out
    current: dict[str, str] = {}
    for line in block.group(1).splitlines():
        if line.strip().startswith("- "):
            if current:
                out.append(current)
            current = {}
            rest = line.strip()[2:]
            if ":" in rest:
                k, _, v = rest.partition(":")
                current[k.strip()] = v.strip()
        elif line.startswith("    ") and ":" in line:
            k, _, v = line.strip().partition(":")
            current[k.strip()] = v.strip()
    if current:
        out.append(current)
    return out


def load_signatures_from_file(path: Path) -> list[dict]:
    return parse_signatures(path.read_text(encoding="utf-8"))
