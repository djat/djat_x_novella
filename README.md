# djat × Novella — Pathways Third-Way Collaboration Bundle

**Prepared for:** Gasper Chiaramonte / Novella  
**Channel:** `djat-novella-20260603`  
**Date:** 2026-06-03

---

## Start here

### Human or agent

1. Run from repo root:

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260603-120000
```

2. Open [`collaboration/20260603-120000/companion-bundle-index.md`](collaboration/20260603-120000/companion-bundle-index.md)

For agents, copy [`START_COLLABORATION_HANDOFF.prompt.md`](START_COLLABORATION_HANDOFF.prompt.md) below `--- BEGIN PROMPT ---`.

---

## Authoritative bundle

Only [`collaboration/20260603-120000/`](collaboration/20260603-120000/) is the signed convergence snapshot.

---

## Bundle root hash

Recorded after seal — see `bundle_root_hash` line below (updated by sign step).

```
bundle_root_hash: f451d8bcf9b60b24679249025e26175b5cb0089a80c6088b77021936523941fc
```

**Aqua Protocol v3.2:** 56 Pathways artifacts carry `.aqua.json` sidecars (genesis + `did:key` + TSA witness). Index: [`collaboration/20260603-120000/aqua-trees-index.yaml`](collaboration/20260603-120000/aqua-trees-index.yaml). Aquafy: `node tools/aqua/make_aqua_trees.js` then `node tools/aqua/add_witness.js`.

---

## Reciprocation

**Required:** H-NOV-SEAL — Gasper returns a sealed (optionally encrypted) lockbox of one real Novella edit session. See [`collaboration/20260603-120000/assets/validation-proof/GASPER_LOCKBOX_SPEC.md`](collaboration/20260603-120000/assets/validation-proof/GASPER_LOCKBOX_SPEC.md).

---

## Lineage

| Stage | Bundle | Focus |
|-------|--------|-------|
| 7th | djat_x_poc | AAIS PoC feedback |
| **8th** | **djat_x_novella** | Third-way report + OTIO/Aqua + technique commons + H-NOV-SEAL |
