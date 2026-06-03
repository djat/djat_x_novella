# Aqua tooling — Aqua Protocol v3.2

Aquafies Pathways YAML artifacts in the collaboration bundle with genesis + `did:key` signature + TSA witness.

## Setup

```bash
cd tools/aqua && npm install
```

## Full pipeline (repo root)

```bash
node tools/aqua/make_aqua_trees.js
node tools/aqua/add_witness.js
python3 tools/collaboration-bundle/sign_bundle.py sign collaboration/20260603-120000 \
  --bundle-id djat-novella-20260603 \
  --issuer "Originator (Pathways framework author)"
```

Private key: `keys/aqua-signing.did.json` (gitignored)
