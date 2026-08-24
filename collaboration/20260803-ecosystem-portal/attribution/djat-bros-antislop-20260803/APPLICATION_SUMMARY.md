# Bros attribution — Novella ecosystem portal (2026-08-03)

Contributor channel **`djat-bros-20260722`** applied **`pkg:pia-szabo-quarterly-antislop@v1`** and Collaborator 2 style rules to the Open Media ecosystem portal work in **`djat_x_novella`**.

## What was recorded

| Artifact | Location |
|----------|----------|
| Full delta ledger (104 files) | [`reports/DELTA_ATTRIBUTION.json`](reports/DELTA_ATTRIBUTION.json) |
| Human-readable delta report | [`reports/DELTA_ATTRIBUTION.md`](reports/DELTA_ATTRIBUTION.md) |
| Rendered-portal slop report | [`reports/SLOP_REPORT.after.json`](reports/SLOP_REPORT.after.json) |
| Crawl corpus | [`evidence/crawl/corpus.json`](evidence/crawl/corpus.json) |
| PathwayRuns (15) | [`pathway-runs/`](pathway-runs/) |
| Run summary | [`RUN_SUMMARY.json`](RUN_SUMMARY.json) |

## Pathway templates encoded

**Bros (outside-in pipeline):**

- `Web.Corpus.CrawlRenderedSite@v1`
- `Bros.Language.AntiSlop.LintCrawledSite@v1`
- `Bros.Language.AntiSlop.LintLayoutAffordance@v1`
- `Bros.Language.AntiSlop.MapFindingToSource@v1`
- `Bros.Language.AntiSlop.ComposeSlopReport@v1`
- `Bros.Language.AntiSlop.RecordTextDelta@v1` (10 category runs)

**Novella ecosystem (referenced per change category):**

- `Ecosystem.Media.Bundle.ExtendCollaboration@v1`
- `Ecosystem.Peering.CrossBundleLink@v1`
- `Partnership.Mediabunny.AttestedBoundary@v1`
- `Experience.Partnership.MediabunnyOpenInvitation@v1`
- `Ecosystem.Media.Timeline.AnchorAllPathways@v1`

## Refresh

From **`djat_x_bros`** (use legal-services-crew venv for PyYAML):

```bash
/Users/djathomson/Projects/davidXverses/legal-services-crew/.venv/bin/python \
  tools/antislop/run_bros_attribution_novella_ecosystem.py
```

Cross-repo pointer (contributor bundle):  
`djat_x_bros/collaboration/20260722-160000/attribution/djat-novella-ecosystem-20260803/sidecars/djat-novella-ecosystem-pointer.v1.yaml`
