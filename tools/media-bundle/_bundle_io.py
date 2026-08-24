"""Minimal YAML helpers for bundle verification (stdlib only)."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any


def load_file(path: Path) -> Any:
    text = path.read_text(encoding="utf-8")
    if path.suffix == ".json":
        return json.loads(text)
    return parse_simple_yaml(text)


def parse_simple_yaml(text: str) -> dict[str, Any]:
    """Parse flat/nested structures used in bundle manifests (not a full YAML loader)."""
    root: dict[str, Any] = {}
    stack: list[tuple[int, dict | list]] = [(0, root)]
    current_key: str | None = None
    list_key: str | None = None

    for raw in text.splitlines():
        if not raw.strip() or raw.strip().startswith("#"):
            continue
        indent = len(raw) - len(raw.lstrip(" "))
        line = raw.strip()

        while stack and indent < stack[-1][0]:
            stack.pop()

        container = stack[-1][1]

        if line.startswith("- "):
            item = line[2:].strip()
            if isinstance(container, list):
                if item.endswith(":"):
                    obj: dict[str, Any] = {}
                    container.append(obj)
                    stack.append((indent + 2, obj))
                    current_key = item[:-1]
                else:
                    container.append(strip_quotes(item))
            elif isinstance(container, dict) and list_key:
                lst = container.setdefault(list_key, [])
                if not isinstance(lst, list):
                    lst = container[list_key] = []
                lst.append(strip_quotes(item))
            continue

        if ":" not in line:
            continue
        key, _, rest = line.partition(":")
        key = key.strip()
        rest = rest.strip()
        if isinstance(container, dict):
            if rest == "" or rest == "|":
                if rest == "|":
                    container[key] = ""
                else:
                    container[key] = {}
                    stack.append((indent + 2, container[key]))
                    list_key = key if key.endswith("s") else None
            elif rest.startswith("[") and rest.endswith("]"):
                inner = rest[1:-1].strip()
                container[key] = [strip_quotes(x.strip()) for x in inner.split(",") if x.strip()]
            else:
                container[key] = strip_quotes(rest)
            current_key = key
            if rest == "":
                list_key = key
    return root


def strip_quotes(value: str) -> str:
    if (value.startswith('"') and value.endswith('"')) or (
        value.startswith("'") and value.endswith("'")
    ):
        return value[1:-1]
    return value
