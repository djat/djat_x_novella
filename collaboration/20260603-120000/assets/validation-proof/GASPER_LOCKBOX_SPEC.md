# H-NOV-SEAL — Gasper reciprocal lockbox specification

**Experiment ID:** H-NOV-SEAL  
**Blocking on:** Gasper Chiaramonte / Novella  
**Outbound channel:** `djat-novella-20260603`

---

## Goal

Perform **one real edit** in Novella Studio. Export everything as **PathwayRuns** anchored to **OpenTimelineIO**, then return a **sealed** collaboration bundle (optionally **encrypted**) that others can verify, mine for techniques, compare, merge, and follow under **embedded licensing**.

---

## Prerequisites

1. Verify outbound bundle: `python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260603-120000`
2. Read [`../../executive-summaries/NOVELLA_PATHWAYS_THIRD_WAY_REPORT.md`](../../executive-summaries/NOVELLA_PATHWAYS_THIRD_WAY_REPORT.md)

---

## Edit session (in Novella)

1. Open or create a project (any length; generative or mixed footage).
2. Make a meaningful sequence of edits (cuts, trims, reorders, discards via time-machine if available).
3. For **each meaningful editorial decision** (or batched milestones), record a PathwayRun via `Editorial.Attestation.RecordEdit@v1` (or product-equivalent).
4. Anchor runs to OTIO with `Editorial.Timeline.AnchorPathwayRun@v1` — markers on the project timeline with metadata per `timeline/otio/schemas/Novella.PathwayRunAnchor.schema.json`.

---

## Encode at least one technique

Publish at least one pathway template you used (frankenbits or your own name):

- Base triple: `Editorial.Technique.<Name>@v1`
- Optional genre forks: `.Documentary@v1`, `.Dramedy@v1` (or other lenses)
- Set `license_terms` (start at `discoverable`: attribution + fork allowed)
- Set `originator_id` to your signing DID

---

## Reciprocal bundle layout

```
collaboration/YYYYMMDD-HHMMSS-reciprocal/
  companion-bundle-index.md
  collaboration-spine.md
  collaboration-manifest.yaml
  attestations/
    CONTENT_MANIFEST.yaml
    BUNDLE_SIGNATURE.json
  pathway-runs/
    index.yaml
    pr_*.json
  timeline/
    timeline-manifest.yaml
    events/evt_*.json
    otio/
      project.otio          # your edit timeline (not just attestation track)
      mappings/aqua-otio-map.yaml
  novella-pathways/
    pathways/               # your technique templates
  assets/
    validation-proof/
      H-NOV-SEAL-RESULT.md  # self-assessment against success criteria
  ENCRYPTION.md             # only if payload encrypted
```

---

## Seal

From `djat_x_novella` repo root (or standalone repo with copied `tools/collaboration-bundle/`):

```bash
python3 tools/collaboration-bundle/sign_bundle.py sign collaboration/YYYYMMDD-HHMMSS-reciprocal
```

Record `bundle_root_hash` in reciprocal README **outside** the sealed folder.

---

## Optional encryption

If encrypting before transfer:

1. Encrypt the `collaboration/YYYYMMDD-HHMMSS-reciprocal/` tarball or directory with **age** or OpenSSL CMS to Originator's public key.
2. Document algorithm and fingerprint in `ENCRYPTION.md` inside the **outer** wrapper (not inside the hash manifest if that would break verify).
3. Provide ciphertext + sidecar; Originator decrypts then runs `verify`.

Never commit private keys.

---

## Success criteria (H-NOV-SEAL)

| # | Criterion |
|---|-----------|
| 1 | `sign_bundle.py verify` → OK |
| 2 | `project.otio` parses (opentimelineio or Novella export) |
| 3 | Every listed edit has `pathway-runs/pr_*.json` |
| 4 | OTIO marker `metadata` matches `aqua-otio-map.yaml` event ids |
| 5 | ≥1 `Editorial.Technique.*` pathway with genre guardrails |
| 6 | `license_terms` present and non-empty on published templates |

---

## Falsifiers

- Marker timestamps disagree with event JSON without documented drift policy  
- PathwayRun missing for a claimed edit in H-NOV-SEAL-RESULT.md  
- Fork simulation strips `license_terms` without Aqua violation flag  

---

## Return

Deliver reciprocal bundle (and optional ciphertext) to Originator. Bundle fate on outbound instance moves toward `SEALED` when H-NOV-SEAL evaluates pass.
