#!/usr/bin/env python3
"""Verify cross-bundle-anchor.yaml against live BUNDLE_SIGNATURE.json files."""

from __future__ import annotations

import argparse
import base64
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

from _anchor_sig import load_signatures_from_file
from _bundle_io import load_file

import hashlib as _hashlib


def canonical_json(obj: object) -> bytes:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")


def digest_obj(obj: object) -> str:
    return _hashlib.sha256(canonical_json(obj)).hexdigest()


def load_anchor(path: Path) -> dict:
    return load_file(path)


def body_for_digest(data: dict) -> dict:
    out = dict(data)
    out.pop("signatures", None)
    out.pop("anchor_digest", None)
    out.pop("instance_9_anchor", None)
    return out


def read_bundle_hash(bundle_root: Path) -> str:
    sig = bundle_root / "attestations/BUNDLE_SIGNATURE.json"
    if not sig.is_file():
        raise FileNotFoundError(sig)
    return json.loads(sig.read_text(encoding="utf-8")).get("bundle_root_hash", "")


def verify_signature(record: dict, repo_root: Path, anchor_path: Path) -> None:
    sigs = load_signatures_from_file(anchor_path)
    if not sigs:
        parsed = record.get("signatures") or []
        sigs = [s for s in parsed if isinstance(s, dict)]
    if not sigs:
        print("warn: no signatures on anchor", file=sys.stderr)
        return
    digest = record.get("anchor_digest")
    if not digest:
        raise ValueError("missing anchor_digest")
    expected = digest_obj(body_for_digest(record))
    if expected != digest:
        raise ValueError("anchor_digest mismatch")

    for sig in sigs:
        if not isinstance(sig, dict):
            continue
        if sig.get("over") != digest:
            raise ValueError("signature over field mismatch")
        pub_rel = sig.get("public_key_pem_path") or "keys/bundle-signing.public.pem"
        pub = repo_root / pub_rel
        if not pub.is_file():
            raise FileNotFoundError(pub)
        sig_bytes = base64.b64decode(sig["signature_base64"])
        with tempfile.NamedTemporaryFile(delete=False) as sf:
            sf.write(sig_bytes)
            sf.flush()
            proc = subprocess.run(
                [
                    "openssl",
                    "pkeyutl",
                    "-verify",
                    "-pubin",
                    "-inkey",
                    str(pub),
                    "-rawin",
                    "-in",
                    "/dev/stdin",
                    "-sigfile",
                    sf.name,
                ],
                input=digest.encode("utf-8"),
                capture_output=True,
            )
        if proc.returncode != 0:
            raise ValueError("Ed25519 signature verification failed")


def verify_ptp_pin(record: dict, ptp_root: Path) -> None:
    ptp = record.get("ptp_normative") or {}
    commit = ptp.get("git_commit")
    if commit and (ptp_root / ".git").is_dir():
        proc = subprocess.run(
            ["git", "rev-parse", "HEAD"],
            cwd=str(ptp_root),
            capture_output=True,
            text=True,
        )
        if proc.returncode == 0 and proc.stdout.strip() != commit:
            print(
                f"warn: PTP_ROOT HEAD {proc.stdout.strip()} != pinned {commit}",
                file=sys.stderr,
            )

    for entry in ptp.get("files") or []:
        if not isinstance(entry, dict):
            continue
        rel = entry.get("path")
        if not rel:
            continue
        path = ptp_root / rel
        if not path.is_file():
            print(f"warn: missing pinned file {path}", file=sys.stderr)
            continue
        expected = entry.get("content_sha256")
        if expected:
            import hashlib

            got = hashlib.sha256(path.read_bytes()).hexdigest()
            if got != expected:
                raise ValueError(f"ptp pin mismatch for {rel}: expected {expected}, got {got}")


def resolve_ptp_root(explicit: Path | None, repo_root: Path) -> Path | None:
    if explicit:
        return explicit.resolve()
    env = os.environ.get("PTP_ROOT", "").strip()
    if env:
        return Path(env).resolve()
    sibling = repo_root.parent / "djat_x_ptp"
    if sibling.is_dir():
        return sibling.resolve()
    return None


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("anchor_file", type=Path)
    parser.add_argument("--ptp-root", type=Path, default=None)
    args = parser.parse_args()

    anchor_path = args.anchor_file.resolve()
    record = load_anchor(anchor_path)
    bundle_root = anchor_path.parent.parent
    repo_root = bundle_root
    for _ in range(8):
        if (repo_root / "collaboration").is_dir():
            break
        repo_root = repo_root.parent

    expected_digest = digest_obj(body_for_digest(record))
    if record.get("anchor_digest") in (None, "", "placeholder"):
        print("error: anchor_digest not computed; run sign_cross_bundle_anchor.py sign", file=sys.stderr)
        return 1
    if record.get("anchor_digest") != expected_digest:
        print("error: anchor_digest stale", file=sys.stderr)
        return 1

    local_snap = record.get("local_genesis") or {}
    local_path = repo_root / local_snap.get("snapshot", "")
    if local_path.is_dir():
        got = read_bundle_hash(local_path)
        want = local_snap.get("bundle_root_hash")
        if want and got != want:
            print(f"error: local_genesis hash mismatch: manifest {got} != anchor {want}", file=sys.stderr)
            return 1

    inst9 = record.get("instance_9_anchor") or {}
    inst9_path = repo_root / inst9.get("snapshot", "collaboration/20260803-ecosystem-portal")
    if inst9_path.is_dir():
        got9 = read_bundle_hash(inst9_path)
        want9 = inst9.get("bundle_root_hash")
        if want9 and want9 not in ("placeholder_reseal_updates", "", None):
            if got9 != want9:
                print(
                    f"warn: instance_9_anchor documents {want9}; live seal is {got9} (document facet)",
                    file=sys.stderr,
                )
        elif got9:
            print(f"note: instance_9 live bundle_root_hash {got9}", file=sys.stderr)

    peer = record.get("peer_genesis") or {}
    ptp_root = resolve_ptp_root(args.ptp_root, repo_root)
    if ptp_root:
        peer_path = ptp_root / peer.get("snapshot", "collaboration/20260803-ptp-genesis")
        if peer_path.is_dir():
            got = read_bundle_hash(peer_path)
            want = peer.get("bundle_root_hash")
            if want and got != want:
                print(f"error: peer_genesis hash mismatch: {got} != {want}", file=sys.stderr)
                return 1
        try:
            verify_ptp_pin(record, ptp_root)
        except ValueError as exc:
            print(f"error: {exc}", file=sys.stderr)
            return 1

    try:
        verify_signature(record, repo_root, anchor_path)
    except (ValueError, FileNotFoundError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1

    print("cross_bundle_anchor_verify: OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
