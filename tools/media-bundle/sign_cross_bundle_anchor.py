#!/usr/bin/env python3
"""Digest and sign cross-bundle-anchor.yaml (canonical JSON digest)."""

from __future__ import annotations

import argparse
import base64
import hashlib
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

from _bundle_io import load_file


def canonical_json(obj: object) -> bytes:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")


def digest_obj(obj: object) -> str:
    return hashlib.sha256(canonical_json(obj)).hexdigest()


def body_for_digest(data: dict) -> dict:
    out = dict(data)
    out.pop("signatures", None)
    out.pop("anchor_digest", None)
    out.pop("instance_9_anchor", None)
    return out


def read_bundle_hash(bundle_root: Path) -> str:
    sig = bundle_root / "attestations/BUNDLE_SIGNATURE.json"
    if not sig.is_file():
        return ""
    return json.loads(sig.read_text(encoding="utf-8")).get("bundle_root_hash", "")


def sign_hash(key_path: Path, digest_hex: str) -> str:
    proc = subprocess.run(
        [
            "openssl",
            "pkeyutl",
            "-sign",
            "-inkey",
            str(key_path),
            "-rawin",
            "-in",
            "/dev/stdin",
        ],
        input=digest_hex.encode("utf-8"),
        check=True,
        capture_output=True,
    )
    return base64.b64encode(proc.stdout).decode("ascii")


def patch_anchor_file(path: Path, digest: str, signatures: list[dict], instance_9_hash: str | None) -> None:
    text = path.read_text(encoding="utf-8")
    if instance_9_hash:
        text = re.sub(
            r"(instance_9_anchor:\n(?:  .+\n)+?  bundle_root_hash:)\s+\S+",
            rf"\1 {instance_9_hash}",
            text,
            count=1,
        )
    if signatures:
        sig_lines = ["signatures:"]
        for sig in signatures:
            sig_lines.append("  - peer_id: originator")
            sig_lines.append("    alg: Ed25519")
            sig_lines.append(f"    over: {digest}")
            sig_lines.append(f"    signature_base64: {sig['signature_base64']}")
            sig_lines.append(f"    signed_at: {sig['signed_at']}")
            sig_lines.append("    public_key_pem_path: keys/bundle-signing.public.pem")
        sig_block = "\n".join(sig_lines) + "\n"
    else:
        sig_block = "signatures: []\n"

    if re.search(r"^anchor_digest:", text, flags=re.M):
        text = re.sub(r"^anchor_digest:\s+.*$", f"anchor_digest: {digest}", text, flags=re.M)
        text = re.sub(r"^signatures:.*$", sig_block.rstrip(), text, count=1, flags=re.M)
    path.write_text(text.rstrip() + "\n", encoding="utf-8")


def cmd_sign(args: argparse.Namespace) -> int:
    path = args.anchor_file.resolve()
    data = load_file(path)
    repo_root = path
    for _ in range(8):
        if (repo_root / "keys/bundle-signing.key").is_file():
            break
        repo_root = repo_root.parent
    key = repo_root / "keys/bundle-signing.key"

    instance_9_hash = None
    if args.update_instance_9:
        inst9 = repo_root / "collaboration/20260803-ecosystem-portal"
        h = read_bundle_hash(inst9)
        if h:
            instance_9_hash = h
            data.setdefault("instance_9_anchor", {})
            if isinstance(data["instance_9_anchor"], dict):
                data["instance_9_anchor"]["bundle_root_hash"] = h

    digest = digest_obj(body_for_digest(data))
    signatures: list[dict] = []
    if key.is_file():
        try:
            sig_b64 = sign_hash(key, digest)
        except subprocess.CalledProcessError as exc:
            print(f"error: openssl sign failed: {exc.stderr}", file=sys.stderr)
            return 1
        signatures.append(
            {
                "signature_base64": sig_b64,
                "signed_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            }
        )
    else:
        print(f"warn: no key at {key}; anchor_digest only", file=sys.stderr)

    patch_anchor_file(path, digest, signatures, instance_9_hash)
    print(f"anchor_digest: {digest}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest="cmd", required=True)
    sign_p = sub.add_parser("sign")
    sign_p.add_argument("anchor_file", type=Path)
    sign_p.add_argument("--update-instance-9", action="store_true")
    sign_p.set_defaults(func=cmd_sign)
    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
