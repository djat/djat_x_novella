# ArtCraft × Novella: sovereign partnership invitation

## What we are asking

Novella’s June 2026 plan already names an **[ArtCraft](https://getartcraft.com/)-shaped** wedge: **free local editing**, **paid generation compute**, and a marketplace of models, not a tax on the edit itself. [ArtCraft](https://getartcraft.com/) ships a **fast, open desktop app** for AI video and images; Novella ships a **generative MAM + browser NLE** with a **time-machine** that records editorial decisions (cuts, rejects, prompts, model choices, consent boundaries).

We invite ArtCraft to recognize a **shared Pathways layer** for **generation orchestration and training consent**, encoded as templates in this repo:

| Pathway | Purpose |
|---------|---------|
| `Ecosystem.Generation.ModelRoutingContract@v1` | How Novella `Render` / marketplace ports call external or local gen backends |
| `Partnership.ArtCraft.AttestedBoundary@v1` | Open desktop gen stack vs Novella guarded core + dataset policy |
| `Experience.Partnership.ArtCraftOpenInvitation@v1` | This invitation journey |

**Not asked:** monorepo merge, trademark co-branding, or relicensing either product.

**Optional:** return a **stub reciprocal bundle** acknowledging integration intent (**H-ART-RECIPROCATE**).

---

## Why Pathways on top of product licenses

Product licenses govern **binaries and source**. Pathways governs **how editorial and generative workflows become attestable artifacts**: PathwayRuns, `license_terms`, `consent_scope`, OTIO markers, and offline-verifiable bundles (`sign_bundle.py verify`). That is what lets **editors keep ownership** of techniques while still contributing to a **media commons training substrate** with provenance that survives export, training, and inference.

---

## Synergy (comparable to Mediabunny, different layer)

| Layer | [Mediabunny](https://mediabunny.dev/) partnership | [ArtCraft](https://getartcraft.com/) partnership |
|-------|---------------------------------------------------|--------------------------------------------------|
| Port | `MediaResolver` (client media spine) | `Render` + generation marketplace |
| Question | How do bytes reach the timeline? | How do models run, bill, and leave attributable traces? |
| Open wedge | MPL-2.0 decode/mux library | Open desktop gen app + local GPU |
| Novella core | Guarded timeline, time-machine, MAM | Same; dataset capture is the moat |

Mediabunny and ArtCraft are **adjacent, not competing**: decode/proxy vs generate/review. Both fit **sovereign repos + attested contracts**.

---

## Read first

1. [`ARTCRAFT_BOUNDARY_SPEC.md`](ARTCRAFT_BOUNDARY_SPEC.md)  
2. [`../../executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md`](../../executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md) (Pathways + training substrate)  
3. [`../../developers/otio-pathway-bridge.md`](../../developers/otio-pathway-bridge.md) (`consent_scope`, PathwayRun anchors)  
4. [`../../collaboration-pathways/test/HYPOTHESES.md`](../../collaboration-pathways/test/HYPOTHESES.md), H-ART-*  
5. Mediabunny boundary (media spine): [`../mediabunny/MEDIABUNNY_BOUNDARY_SPEC.md`](../mediabunny/MEDIABUNNY_BOUNDARY_SPEC.md)

---

## Verify invitation bundle

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260803-ecosystem-portal
```

---

## Contact framing

This invitation is **parallel** to Mediabunny and **H-NOV-SEAL**: generation-marketplace partnership with shared attestations, not a requirement that ArtCraft adopt Novella’s guarded NLE core.
