# Novella Studio Application Playbook

**Product:** Novella Studio (browser NLE + generative MAM)  
**Channel:** `djat-novella-ecosystem-20260803`  
**Conformance:** M (bundle encoding; product execution pending)  
**Parent editorial package:** [`../../20260603-120000/novella-pathways/APPLICATION_PLAYBOOK.md`](../../20260603-120000/novella-pathways/APPLICATION_PLAYBOOK.md)

## Problem

Novella Studio must integrate Pathways so every meaningful edit produces **attested workflow data** (PathwayRuns, OTIO anchors, `consent_scope`) without opening the guarded timeline/compositor core. That data feeds the **media commons training substrate** described in [`../executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md`](../executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md).

## Primitive

An **Application Playbook** is a versioned recipe: prose + pathway templates + patterns + terms. Identical instantiations across substrates become **canon candidates**; substrate-specific steps remain **legitimate alternatives** (see Notes Emergence report in instance 8).

## Module graph (Studio)

```
Time-machine capture
  → Editorial.* pathways (technique, commons, dataset consent)
  → OTIO ProjectStore + PathwayRun anchors
  → Export tiers (train / eval / interchange)
  → sign_bundle verify
```

## Core journeys

| Journey | Pathway |
|---------|---------|
| Open-source strategy review | `Experience.Novella.OpenSourceStrategyReview@v1` (instance 8) |
| Seal editing session | `Experience.Novella.SealEditingSession@v1` (instance 8) |
| Package this playbook | `Experience.Novella.StudioApplicationPlaybook@v1` (instance 9) |

## IDE substrate dependencies

Vendored from legal-services-crew ([`../ide-core-pathways/README.md`](../ide-core-pathways/README.md)):

| Package | Role |
|---------|------|
| `pathways-application-install` | Install and verify Application Bundle artifacts longitudinally |
| `antislop-outsidein-pathways` | Multi-step crawl → lint → map → report → repair → provenance bind |
| `bros-pathways` | Language lint, marketing context/outcome, longitudinal reports |
| `ztp-pathways` | Synthesis boundary declare/enforce/audit (agentic orchestration DSL) |

Track upstream pins with `Ecosystem.IDE.TrackVendorSnapshot@v1` and [`../ide-core-pathways/longitudinal-registry.json`](../ide-core-pathways/longitudinal-registry.json).

## Ports (Novella plan)

`MediaResolver`, `ProjectStore`, `SyncProvider`, `AssetCatalog`, `Auth`, `Render`: Studio playbook binds **ProjectStore**, **Render**, and editorial PathwayRuns; partner playbooks cover Mediabunny (`MediaResolver`) and ArtCraft (`Render` routing).

## Falsification

**H-NOV-APP-STUDIO** in [`../collaboration-pathways/test/HYPOTHESES.md`](../collaboration-pathways/test/HYPOTHESES.md).
