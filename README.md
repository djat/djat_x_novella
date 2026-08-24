# djat × Novella — Pathways Third-Way Collaboration Bundle

**Prepared for:** Gasper Chiaramonte / Novella  
**Channels:** `djat-novella-20260603` (instance 8) · `djat-novella-ecosystem-20260803` (instance 9)  
**Date:** 2026-06-03 (instance 8) · 2026-08-03 (instance 9 portal)

---

## Start here

### Human or agent

**Instance 9 — Open Media Developer Ecosystem Portal**

1. Verify:

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260803-ecosystem-portal
python3 tools/media-bundle/verify_media_bundle.py collaboration/20260803-ecosystem-portal
```

2. Open [`collaboration/20260803-ecosystem-portal/companion-bundle-index.md`](collaboration/20260803-ecosystem-portal/companion-bundle-index.md)

3. Interop / Media Bundle (Pathways Trusted Peering (PTP)): [`developers/open-media-peering-interop.md`](collaboration/20260803-ecosystem-portal/developers/open-media-peering-interop.md) · portal route `/interop`

4. Run the static site: `npm run dev --prefix portal` — see [`portal/README.md`](portal/README.md)

**Instance 8 — Third-way report (parent)**

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260603-120000
```

[`collaboration/20260603-120000/companion-bundle-index.md`](collaboration/20260603-120000/companion-bundle-index.md)

For agents, copy [`START_COLLABORATION_HANDOFF.prompt.md`](START_COLLABORATION_HANDOFF.prompt.md) below `--- BEGIN PROMPT ---`.

---

## Authoritative bundles

| Instance | Path | Role |
|----------|------|------|
| 8 | [`collaboration/20260603-120000/`](collaboration/20260603-120000/) | Third-way report + H-NOV-SEAL |
| **9** | [`collaboration/20260803-ecosystem-portal/`](collaboration/20260803-ecosystem-portal/) | Media Bundle + Pathways Trusted Peering (PTP) interop + portal + Mediabunny |

---

## Bundle root hashes

Instance 8:

```
bundle_root_hash: f451d8bcf9b60b24679249025e26175b5cb0089a80c6088b77021936523941fc
```

Instance 9 — authoritative hash: [`collaboration/20260803-ecosystem-portal/attestations/BUNDLE_SIGNATURE.json`](collaboration/20260803-ecosystem-portal/attestations/BUNDLE_SIGNATURE.json)

**Aqua Protocol v3.2:** Instance 8 — 56 trees; instance 9 — 8 trees (ecosystem + mediabunny pathways). Aquafy: `BUNDLE_SNAP=collaboration/20260803-ecosystem-portal node tools/aqua/make_aqua_trees.js` then `add_witness.js`.

---

## Reciprocation

- **Instance 8 (required):** H-NOV-SEAL — [`GASPER_LOCKBOX_SPEC.md`](collaboration/20260603-120000/assets/validation-proof/GASPER_LOCKBOX_SPEC.md)
- **Instance 9 (optional):** H-MEDIA-RECIPROCATE — Mediabunny stub bundle — [`INVITATION.md`](collaboration/20260803-ecosystem-portal/partners/mediabunny/INVITATION.md)

---

## Lineage

| Stage | Bundle | Focus |
|-------|--------|-------|
| 7th | djat_x_poc | AAIS PoC feedback |
| 8th | **djat_x_novella** | Third-way report + OTIO/Aqua + technique commons + H-NOV-SEAL |
| **9th** | **ecosystem portal** | Media Bundle + Pathways Trusted Peering (PTP) interop, Astro site, Mediabunny invitation |
