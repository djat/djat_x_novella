# Ella Application Playbook

**Product:** Ella (in-product agent orchestration and assistant surface)  
**Company brand:** Novella ([novella.io](https://www.novella.io/)) uses the Novella lockup; Ella uses the **product mark** (see portal branding note).  
**Channel:** `djat-novella-ecosystem-20260803`  
**Conformance:** M

## Problem

Generative assistants in editing products fail when orchestration is opaque: users cannot see **which steps ran**, **under what consent**, or **who owns techniques** contributed to training. Ella must orchestrate multi-step agent workflows **through Pathways**, not ad-hoc prompt chains.

## Primitive

Ella is an **orchestration substrate** sitting beside Novella Studio: it routes tool calls, model stages, and human checkpoints as **Pathway templates** with deterministic assembly where possible and bounded synthesis where required (ZTP boundary pattern from IDE core).

## Module graph (Ella)

```
User intent
  → ZTP.Synthesis.StagePrompt / Consume (vendored IDE core)
  → Editorial.MetaTechnique / Experience pathways
  → PathwayRun ledger + OTIO markers (consent_scope)
  → Optional export to media commons (editor-owned attribution)
```

## Synergy with Studio

| Surface | Captures | Playbook |
|---------|----------|----------|
| Novella Studio | Cuts, bins, time-machine, MAM | [`APPLICATION_PLAYBOOK_NOVELLA_STUDIO.md`](APPLICATION_PLAYBOOK_NOVELLA_STUDIO.md) |
| Ella | Agent plans, tool loops, generative staging | This document |

Same **Application Playbook packaging** (`Ecosystem.Application.PackagePlaybooks@v1`) lets both products be **installed, verified, and tracked longitudinally** like any IDE Application Bundle.

## IDE orchestration pathways (vendored)

From [`../ide-core-pathways/`](../ide-core-pathways/):

- **Outside-in pipeline:** `Web.Corpus.CrawlRenderedSite@v1` through `Bros.Language.AntiSlop.ComposeSlopReport@v1`  
- **Provenance:** `Pathways.Provenance.BindCommitToPathwayRun@v1`  
- **Trust / repair ladder:** `Pathways.TrustKey.IssueForRepairLadder@v1`, `Pathways.TrustKey.VerifyRepairLadderLink@v1`  
- **Multi-agent synthesis guardrails:** `ZTP.Boundary.Declare`, `ZTP.Synthesis.StagePrompt`, `ZTP.Synthesis.Consume`, `ZTP.Audit.Boundary`  
- **Longitudinal marketing / outcome:** `Bros.Marketing.EncodeContext@v1`, `Bros.Marketing.TrackOutcome@v1`, `Bros.Marketing.LongitudinalReport@v1`

## Packaging journey

| Step | Pathway |
|------|---------|
| Author Ella playbook artifact | `Experience.Ella.ApplicationPlaybook@v1` |
| Co-package with Studio | `Ecosystem.Application.PackagePlaybooks@v1` |
| Record vendor snapshot | `Ecosystem.IDE.TrackVendorSnapshot@v1` |

## Falsification

**H-NOV-APP-ELLA** and **H-IDE-LONGITUDINAL** in [`../collaboration-pathways/test/HYPOTHESES.md`](../collaboration-pathways/test/HYPOTHESES.md).
