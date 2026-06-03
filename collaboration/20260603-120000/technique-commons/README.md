# Editorial best-practices commons

A **commons** is a lifecycle on Pathway templates—not a single OSS license.

## States

| State | Creator control | Typical `license_terms` |
|-------|-----------------|-------------------------|
| Private draft | Only author runs | `no_redistribution` |
| Discoverable | Metadata public; runs private | `attribution_required`, `fork_allowed` |
| Progressive recovery | Forks accrue attribution/revenue | `revenue_share_pct`, `merge_requires_attribution` |
| Canon retired | Frozen reference version | `canon_immutable`, `successor_triple_required` |

## Example: frankenbits

See [`frankenbits.example.yaml`](frankenbits.example.yaml) and [`../novella-pathways/data/editorial-techniques-index.v1.yaml`](../novella-pathways/data/editorial-techniques-index.v1.yaml).

**Frankenbits** — assembling micro-fragments from disparate takes into one beat. Genre forks apply different guardrails:

- **Documentary** — stricter disclosure; fewer deceptive jumps  
- **Dramedy** — broader performance stitching; timing-first  

Promote via `Editorial.Commons.PromoteToCanon@v1` when community threshold met.

## Gasper

Add your techniques to the reciprocal lockbox under `novella-pathways/pathways/` with your DID as `originator_id`.
