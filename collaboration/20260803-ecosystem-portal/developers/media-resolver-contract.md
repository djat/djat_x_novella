# MediaResolver contract: client media spine

## Architectural placement

Novella splits **edit spine** (timeline, bins, OTIO, CRDT) from **media spine** (pixels/samples by reference). The only heavy payload crossing the trust boundary is a **chunk of essence** about to be viewed or edited.

`MediaResolver` is one of six ports. It turns a **reference** into addressable bytes for the client engine.

---

## Reference kinds

| Kind | Example | Resolver duty |
|------|---------|---------------|
| `local_file` | User disk / OPFS mirror | Range read, relink |
| `presigned_url` | User-owned bucket object | HTTP range GET |
| `hls_rendition` | Proxy ladder segment | Segment URL + index |
| `flow_timestamp` | TAMS / live flow (adjacency) | `<flow_id, timestamp>` → segment URL |

All kinds share a **chunked shape** (≈1s segments, m4s-style keys).

---

## Cache layout (browser)

```text
/cache/{assetId}/{renditionId}/{segmentIndex}.m4s
index → IndexedDB: { segmentKey: { bytes, etag/hash, lastUsed, pinned } }
```

Worker thread: fetch by range → validate hash → sync access handle write → update index. Playback engine treats disk and wire uniformly.

**Handles:** cache in/out plus margin ≥ longest allowed transition (drop-frame aware).

---

## Mediabunny mapping (implementation note)

Planned client jobs from Novella plan decision matrix:

| Job | Engine |
|-----|--------|
| Program monitor / compositing feed | Mediabunny → WebGPU |
| Frame-accurate scrub | I-frame renditions, microsecond seek |
| Filmstrip / thumbnails | CanvasSink / canvasesAtTimestamps |
| Chunked timeline + OPFS | Range reads, decode from cache |
| Offline editing | Decode local cache, no server |
| Instant proxy on upload | Client encode while server catches up |
| Draft / review export | Client mux, no queue |

Chunkify (server batch) and AirFrame/TAMS remain **exploratory**: not part of this contract v1.

---

## Capability manifest (H-MEDIA-ATTEST)

Suggested `resolver-capabilities.yaml` fields:

```yaml
mediabunny_version: "semver"
features_used:
  - Input/UrlSource
  - VideoSampleSink
  - Conversion
  - Mp4OutputFormat
novella_adapter_version: "semver"
segment_contract: Ecosystem.Media.SegmentUrlContract@v1
```

---

## Pathways encoding

Steps in the pathway template are **normative behavior**: not source code. Attested runs record which adapter version satisfied the contract at export time.
