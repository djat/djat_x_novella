# Mediabunny ↔ Novella attested boundary

## Principle

**Interconnect, not merge.** Each party keeps its repository, trademark, and license. Integration is defined by **contracts** (`MediaResolver`, segment/URL I/O) and **Pathway attestations**: not shared ownership of source trees.

---

## Responsibility split

| Concern | Mediabunny (MPL-2.0) | Novella |
|---------|----------------------|---------|
| Container read/write, WebCodecs pipeline | Primary library | Consumes via npm dependency |
| Decode, seek, sample iteration | API surface (`Input`, sinks, `Conversion`) | Adapter implements `MediaResolver` |
| HLS / range / blob sources | `UrlSource`, `BlobSource`, formats | Storage backends supply URLs/ranges |
| Client proxy / draft mux | Encode/mux capabilities | Product UX + export policy |
| Timeline, compositor, time-machine | Out of scope | Guarded core |
| OTIO / PathwayRuns | Out of scope | Edit spine + sovereignty layer |
| Cloud transcode ladder | Out of scope (Chunkify exploratory) | Server batch optional |

---

## Contract surface: `MediaResolver`

Novella’s plan defines `MediaResolver` as the port that turns a **reference** into bytes (local file, presigned URL, flow timestamp). Mediabunny implements the **client-side** portion:

- Time-ranged segment reads aligned with cache layout (`/cache/{assetId}/{renditionId}/{segmentIndex}.m4s`)  
- Frame-accurate scrub via I-frame renditions  
- Filmstrip generation without server round-trip  
- Draft export mux without render queue  

Pathway **`Ecosystem.Media.SegmentUrlContract@v1`** normatively describes this behavior without embedding Mediabunny source.

---

## MPL compliance (engineering checklist)

- Keep Mediabunny as **declared dependency** with license notice in Novella distributions that ship client bundles  
- Modifications to **MPL files** in a fork follow MPL file-level requirements  
- Novella-specific adapter code may use another license per counsel; **do not** commingle proprietary secrets into Mediabunny upstream without separate agreement  

---

## Attestation artifact (H-MEDIA-ATTEST)

A minimal integration proof bundle may contain:

- `project.otio` (geometry only)  
- `pathway-runs/` ledger referencing resolver capability manifest  
- `resolver-capabilities.yaml` listing Mediabunny API features used (version pinned)  

Must verify: `python3 tools/collaboration-bundle/sign_bundle.py verify <folder>`

---

## Non-goals

- Novella does not require Mediabunny to adopt Pathways internally  
- Mediabunny does not require Novella to open guarded engines  
- No exclusive partnership implied by this spec
