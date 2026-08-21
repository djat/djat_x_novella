# License layering: code, cloud, process, names

## Four layers (orthogonal)

| Layer | Mechanism | Governs |
|-------|-----------|---------|
| **Code (OSI / upstream)** | MIT, Apache-2.0, **MPL-2.0**: etc. | Fork, run, modify **source artifacts** |
| **Code (PolyForm cloud SKU)** | Free Trial + commercial | Evaluation and production **hosted** components |
| **Process (Pathways)** | `license_terms` on templates and runs | Techniques, commons lifecycle, export/training policy |
| **Names (Terms)** | `name_license` on Pathways Terms | Provenanced labels (e.g. transmission bundle) |

Only the first two are traditional **software licenses**. Pathways does not replace MPL for Mediabunny or MIT for open plugins, it **stacks** on editorial and collaboration artifacts.

---

## Novella plan, typical assignment

```text
Open periphery          → OSI permissive (adapters, plugins, interchange tools)
Guarded core            → Proprietary + documented API (timeline, compositor, data model)
Cloud orchestration     → Proprietary and/or PolyForm trial + commercial
Mediabunny (upstream)   → MPL-2.0 library (client decode/mux)
Pathway templates/runs  → license_terms (attribution, fork, consent_scope, canon)
```

---

## Mediabunny (MPL-2.0) in the stack

[Mediabunny](https://mediabunny.dev/) is a browser media toolkit (read/write/convert via WebCodecs). Novella’s **`MediaResolver`** implementation may call Mediabunny but **Novella guarded core** and **Novella adapter code** are not “merged into” the Mediabunny repo.

MPL-2.0 obligations apply to **Modifications of MPL-licensed files** and **distribution of MPL code**. Adapter layers that only **link/call** the library at runtime follow your counsel’s standard MPL boundary analysis, documented in [`../partners/mediabunny/MEDIABUNNY_BOUNDARY_SPEC.md`](../partners/mediabunny/MEDIABUNNY_BOUNDARY_SPEC.md).

---

## Pathways `license_terms` (commons)

From the Novella collaboration bundle [`technique-commons/README.md`](../../20260603-120000/technique-commons/README.md):

| State | Typical terms |
|-------|-----------------|
| Private draft | `no_redistribution` |
| Discoverable | `attribution_required`, `fork_allowed` |
| Progressive recovery | `revenue_share_pct`, merge attribution |
| Canon retired | `canon_immutable` |

**OTIO** carries editorial **geometry**; PathwayRuns + markers carry **policy and lineage** ([`../developers/otio-pathway-bridge.md`](../developers/otio-pathway-bridge.md)).

---

## Export tiers (conceptual)

| Export | Code license | Pathways policy |
|--------|--------------|-----------------|
| OTIO cut list | Interchange (Apache-2.0 OTIO ecosystem) | Optional `consent_scope` on markers |
| Signed run summary | N/A | `license_terms` on export pathway |
| Raw time-machine corpus | N/A | Consent aggregate pathways; not “open source” by default |

---

## When to read PolyForm vs Pathways

- **“Can they fork our plugin repo?”** → OSI license on that repo.  
- **“Can they use our hosted storage API in production?”** → Commercial / PolyForm trial SKU.  
- **“Can they train on our editorial decisions?”** → Pathways consent + export pathways, not PolyForm alone.  
- **“Can they call this bundle a transmission bundle?”** → Term `name_license`.

See [`polyform-decision-guide.md`](polyform-decision-guide.md).
