# PolyForm decision guide: Novella ecosystem context

## What PolyForm is for

PolyForm licenses are **source-available tiers** when an OSI-approved license is too permissive for a specific **code artifact** or **SKU**. They are not a substitute for copyright, trademark, or trade secret strategy, and they do not encode **editorial process**: **dataset consent**: or **technique commons** rules (Pathways handles that layer).

---

## Variant map for Novella’s stated plan

| PolyForm variant | Fit | Recommendation |
|------------------|-----|----------------|
| **Noncommercial** | Poor for open **edges** and working creators | Do **not** use for plugins, adapters, or interchange; the generative creator wedge is commercial work |
| **Small Business** | Partial for **hosted-only** components | Possible tier for cloud orchestration; awkward for global “small” creators on free local tier |
| **Free Trial** | Good for **evaluation** of paid cloud | Pair with commercial production terms for storage, generation, managed sync |
| **Internal Use** | Wrong for published editor ecosystem | No redistribution, conflicts with portal and plugin community |
| **Strict** | Poor | No modify/distribute, incompatible with open edges |

---

## What Novella already rejected (plan Ch. 12, 13)

**Diffusion Studio** moved core to invite-only **non-commercial** licensing to monetize the engine. Novella’s plan instead:

- Guards engines via **process and team**: not PolyForm Noncommercial on the NLE core  
- Monetizes **orchestration** (storage, generation, collaboration backend)  
- Opens **periphery** under permissive licenses

Using PolyForm Noncommercial on open edges would **repeat Diffusion’s friction** without Pathways’ attested process-IP story.

---

## Recommended use in this ecosystem

1. **Open edges (adapters, plugins, OTIO interchange):** OSI-permissive (MIT, Apache-2.0, BSD) as planned in the Novella document.  
2. **Closed cloud SKUs:** Consider **PolyForm Free Trial** for evaluation + separate **commercial agreement** for production workloads with marginal cost.  
3. **Mediabunny dependency:** Remains **MPL-2.0** upstream; Novella adapters are separate artifacts, see boundary spec.  
4. **Editorial techniques, runs, export policy:** Pathways **`license_terms`**: not PolyForm, see license layering doc.

---

## AI-era limitation (malus / clean room)

PolyForm restricts **use and distribution of source** under defined terms. It does **not** prevent reimplementation of **patterns** from public behavior or interchange formats. Pathways + consent-scoped PathwayRuns address **decision traces and attested recipes**: not codec plumbing alone.

---

## Portal checklist for counsel

- [ ] Classify each shipping artifact: OSI edge vs closed cloud vs guarded binary/API  
- [ ] If PolyForm applies, limit to **closed SKUs** with explicit trial → commercial path  
- [ ] Ensure MPL-2.0 compliance for Mediabunny linkage (notice, file-level copyleft scope)  
- [ ] Align dataset/training export with Pathways gates, not license text alone
