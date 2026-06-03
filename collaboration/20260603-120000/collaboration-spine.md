# Collaboration spine — Novella × Pathways

**Channel:** `djat-novella-20260603`  
**Prepared by:** Originator  
**Prepared for:** Gasper Chiaramonte / Novella  
**Date:** 2026-06-03

---

## Purpose

This bundle delivers a **strategic analysis** of Novella Studio’s open-source plan (June 2026) and proposes **Pathways as a third way** for protecting editorial process IP, technique commons, and dataset consent—without abandoning open edges or OTIO interchange.

It is also **collaboration instance 8** of the self-describing collaboration-bundle technique, with a **dual timeline** (Aqua events + OpenTimelineIO markers) so future PathwayRuns in this lineage cryptographically anchor to industry-standard editorial geometry.

---

## What you receive

1. [`executive-summaries/NOVELLA_PATHWAYS_THIRD_WAY_REPORT.md`](executive-summaries/NOVELLA_PATHWAYS_THIRD_WAY_REPORT.md) — full narrative (Parts A–I)
2. Source PDFs: Novella open-source plan + Notes emergence report
3. [`novella-pathways/`](novella-pathways/) — Level M pathway stubs (`Editorial.*`, `Audience.*`, `Experience.Novella.*`)
4. [`technique-commons/`](technique-commons/) — frankenbits example and commons lifecycle
5. [`timeline/`](timeline/) — Aqua events parallel to [`timeline/otio/bundle_timeline.otio`](timeline/otio/bundle_timeline.otio)

---

## Reciprocation contract (required)

Novella returns a **reciprocal convergence bundle** after one real editing session:

| Requirement | Detail |
|-------------|--------|
| **Experiment** | H-NOV-SEAL |
| **Spec** | [`assets/validation-proof/GASPER_LOCKBOX_SPEC.md`](assets/validation-proof/GASPER_LOCKBOX_SPEC.md) |
| **Contents** | PathwayRuns for edits; OTIO project; at least one technique pathway; sealed manifest + signature |
| **Optional** | Encryption of payload (documented in reciprocal `ENCRYPTION.md`) |

Strategy feedback in prose is optional; the **lockbox is the proof artifact**.

---

## Verify before trust

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260603-120000
```

Expected: `verify: OK`. That proves byte integrity since seal—not that Novella endorses every recommendation.

---

## Fate

`ASSEMBLED` until H-NOV-SEAL succeeds → `SEALED` | `INVALIDATED` | `INCONCLUSIVE` per [`Collaboration.Investigation.SealOrInvalidateBundle@v1`](collaboration-pathways/pathways/Collaboration.Investigation.SealOrInvalidateBundle.v1.yaml).

---

*Co-originators of the collaboration-bundle technique: transmission-bundle pattern (Jake Hoffberg + Originator). This instance: Novella third-way + OTIO bridge.*
