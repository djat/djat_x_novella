Start here: [`executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md`](executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md). Portal: [`/`](/) (`npm run dev --prefix portal`).

## Verify integrity

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260803-ecosystem-portal
python3 tools/media-bundle/verify_media_bundle.py collaboration/20260803-ecosystem-portal
python3 tools/media-bundle/verify_cross_bundle_anchor.py collaboration/20260803-ecosystem-portal/interop/cross-bundle-anchor.yaml
```

---

## Read order

1. [`executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md`](executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md)
2. [`legal/license-layering.md`](legal/license-layering.md)
3. [`legal/polyform-decision-guide.md`](legal/polyform-decision-guide.md)
4. [`developers/media-resolver-contract.md`](developers/media-resolver-contract.md)
5. [`developers/otio-pathway-bridge.md`](developers/otio-pathway-bridge.md)
6. [`partners/mediabunny/INVITATION.md`](partners/mediabunny/INVITATION.md)
7. [`partners/mediabunny/MEDIABUNNY_BOUNDARY_SPEC.md`](partners/mediabunny/MEDIABUNNY_BOUNDARY_SPEC.md)
8. [`partners/artcraft/INVITATION.md`](partners/artcraft/INVITATION.md)
9. [`partners/artcraft/ARTCRAFT_BOUNDARY_SPEC.md`](partners/artcraft/ARTCRAFT_BOUNDARY_SPEC.md)
10. [`mediabunny-pathways/pathways-index.yaml`](mediabunny-pathways/pathways-index.yaml)
11. [`artcraft-pathways/pathways-index.yaml`](artcraft-pathways/pathways-index.yaml)
12. [`ide-core-pathways/pathways-index.yaml`](ide-core-pathways/pathways-index.yaml)
13. [`novella-applications/APPLICATION_PLAYBOOK_NOVELLA_STUDIO.md`](novella-applications/APPLICATION_PLAYBOOK_NOVELLA_STUDIO.md)
14. [`novella-applications/APPLICATION_PLAYBOOK_ELLA.md`](novella-applications/APPLICATION_PLAYBOOK_ELLA.md)
15. [`developers/open-media-peering-interop.md`](developers/open-media-peering-interop.md)

---

## Media Bundle + Pathways Trusted Peering (PTP) interop

16. [`collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md`](collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md)
17. [`interop/cross-bundle-anchor.yaml`](interop/cross-bundle-anchor.yaml)
18. [`timeline/otio/project.otio`](timeline/otio/project.otio), Pathways.MediaAnchor
19. [`ecosystem-pathways/pathways-index.yaml`](ecosystem-pathways/pathways-index.yaml)
20. [`collaboration-pathways/test/HYPOTHESES.md`](collaboration-pathways/test/HYPOTHESES.md), **H-MEDIA-***, **H-ART-***, **H-NOV-APP-***, **H-IDE-LONGITUDINAL**, **H-TPEER-***, **H-INTEROP-***
21. [`lineage.yaml`](lineage.yaml)
22. [`collaboration-manifest.yaml`](collaboration-manifest.yaml)
23. [`aqua-trees-index.yaml`](aqua-trees-index.yaml), Aqua v3.2 trees

---

## Aqua attestation (v3.2)

`mediabunny-pathways/pathways/*.yaml` and `ecosystem-pathways/pathways/*.yaml` each have `.aqua.json` sidecars (genesis + did:key + TSA). Signer: `did:key:z6MkmsfBpiFwNcD1ZGczRKetHaYaevDBug1s66EfgPP8RkdZ`.

**Sealed `bundle_root_hash`:** see [`attestations/BUNDLE_SIGNATURE.json`](attestations/BUNDLE_SIGNATURE.json) (also in repo [`README.md`](../../README.md)).

---

## Lineage

| Stage | Bundle | Focus |
|-------|--------|-------|
| 8th | `20260603-120000` | Third-way report + H-NOV-SEAL |
| **9th** | **`20260803-ecosystem-portal`** | Media Bundle + PTP interop + Mediabunny + ArtCraft partnerships |
