# Mediabunny × Novella: sovereign partnership invitation

## What we are asking

Novella’s architecture (June 2026 open-source plan) already positions **Mediabunny** as the **client media engine** behind `MediaResolver`: WebCodecs decode, HLS/range reads, filmstrips, OPFS cache, instant proxy, draft mux, all MPL-2.0 clean to build on.

We invite Mediabunny to recognize a **shared contract layer** encoded as Pathways templates in this repo:

| Pathway | Purpose |
|---------|---------|
| `Ecosystem.Media.SegmentUrlContract@v1` | Segment/time-range + URL resolver contract |
| `Partnership.Mediabunny.AttestedBoundary@v1` | MPL engine vs Novella adapter responsibilities |
| `Experience.Partnership.MediabunnyOpenInvitation@v1` | This invitation journey |

**Not asked:** monorepo merge, trademark co-branding, or relicensing either project.

**Optional:** return a **stub reciprocal bundle** acknowledging integration intent (**H-MEDIA-RECIPROCATE**).

---

## Why Pathways on top of MPL

MPL governs **library code**. Pathways governs **how parties attest** integration contracts, capability manifests, and offline-verifiable bundles (`sign_bundle.py verify`), useful for sponsors, downstream editors (Diffusion Studio, Remotion ecosystem), and legal review.

---

## Read first

1. [`MEDIABUNNY_BOUNDARY_SPEC.md`](MEDIABUNNY_BOUNDARY_SPEC.md)  
2. [`../../developers/media-resolver-contract.md`](../../developers/media-resolver-contract.md)  
3. [`../../collaboration-pathways/test/HYPOTHESES.md`](../../collaboration-pathways/test/HYPOTHESES.md), H-MEDIA-*  
4. Parent Novella plan: [`../../../20260603-120000/assets/novella-studio-open-source.pdf`](../../../20260603-120000/assets/novella-studio-open-source.pdf) (Ch. 9, 11)

---

## Verify invitation bundle

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260803-ecosystem-portal
```

---

## Contact framing

Novella product proof (**H-NOV-SEAL**) remains on the Novella collaboration bundle with Gasper Chiaramonte. This invitation is **parallel**: infrastructure partnership at the media spine, sovereign repos, shared attestations.
