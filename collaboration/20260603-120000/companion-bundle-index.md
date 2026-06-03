---
type: bundle-manifest
title: "Novella × Pathways — Companion Bundle Index"
purpose: Read-me-first for Gasper Chiaramonte and the Novella team
created: 2026-06-03
status: ASSEMBLED
addressed_to: Gasper Chiaramonte / Novella
---

# Novella × Pathways — Companion Bundle Index

Start here. [`executive-summaries/NOVELLA_PATHWAYS_THIRD_WAY_REPORT.md`](executive-summaries/NOVELLA_PATHWAYS_THIRD_WAY_REPORT.md) is the primary deliverable.

---

## Status at a glance

| Layer | Value |
|-------|-------|
| **Verify integrity** | `python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260603-120000` |
| **Bundle lifecycle** | `ASSEMBLED` |
| **Primary investigation** | `H-NOV-SEAL` — `design_pending` |
| **Reciprocation** | **required** — Gasper lockbox |

Full guide: [`BUNDLE_STATUS_GUIDE.md`](BUNDLE_STATUS_GUIDE.md)

---

## Read order

1. [`executive-summaries/NOVELLA_PATHWAYS_THIRD_WAY_REPORT.md`](executive-summaries/NOVELLA_PATHWAYS_THIRD_WAY_REPORT.md)
2. [`BUNDLE_STATUS_GUIDE.md`](BUNDLE_STATUS_GUIDE.md)
3. [`assets/novella-studio-open-source.pdf`](assets/novella-studio-open-source.pdf)
4. [`sidecars/notes-emergence-to-editorial.md`](sidecars/notes-emergence-to-editorial.md)
5. [`assets/notes-emergence-report.pdf`](assets/notes-emergence-report.pdf)
6. [`technique-commons/README.md`](technique-commons/README.md)
7. [`novella-pathways/data/editorial-techniques-index.v1.yaml`](novella-pathways/data/editorial-techniques-index.v1.yaml)
8. [`collaboration-pathways/test/HYPOTHESES.md`](collaboration-pathways/test/HYPOTHESES.md) — **H-NOV-SEAL**
9. [`assets/validation-proof/GASPER_LOCKBOX_SPEC.md`](assets/validation-proof/GASPER_LOCKBOX_SPEC.md)
10. [`timeline/VERIFIER.md`](timeline/VERIFIER.md)
11. [`timeline/otio/bundle_timeline.otio`](timeline/otio/bundle_timeline.otio)
12. [`collaboration-spine.md`](collaboration-spine.md)
13. [`collaboration-manifest.yaml`](collaboration-manifest.yaml)
14. [`aqua-trees-index.yaml`](aqua-trees-index.yaml) — **56 Aqua v3.2 trees** (genesis + did:key + TSA)

---

## Aqua attestation (v3.2)

Every `Collaboration.*` and `Editorial.*` / `Audience.*` / `Experience.Novella.*` pathway YAML has a sidecar `.aqua.json` with three revisions. Signer: `did:key:z6MkmsfBpiFwNcD1ZGczRKetHaYaevDBug1s66EfgPP8RkdZ`.

---

## Integrity verification

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260603-120000
```

---

*Channel: djat-novella-20260603*
