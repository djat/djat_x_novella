# Anti-slop report (after)

10 findings across 8 crawled surfaces (374 text blocks) at 5c65a1ded0dc.

- Corpus: `02cd16b1cbd26d8e`
- Prose rules: `e3f9fff25671c444` (6 rules)
- Layout rules: `8e003813a7c062c5`
- Upstream rule file warning: line 44: 'lint_heuristic: reject_fragment_chains_in_body: true' is not valid YAML (scalar followed by a second mapping colon); read as a nested mapping. The published file cannot be parsed as shipped.

## By rule

| Rule | Findings |
| --- | --- |
| `naive-reader` | 10 |

## By surface

| Surface | Findings |
| --- | --- |
| `interop` | 4 |
| `pathways` | 3 |
| `strategy` | 3 |

## Findings

### `naive-reader` (10)

Clause: `fb:collaborator-2-20260722/assume-naive-reader`

#### F-001 — interop.002:p:two-editorial-stacks-for-exa

- Severity: warning
- Surface: http://127.0.0.1:8766/interop
- DOM path: `html > body > div > main > article:nth-of-type(1) > p:nth-of-type(1)`
- Source: `collaboration/20260803-ecosystem-portal/developers/open-media-peering-interop.md` at `Problem`
- Undefined jargon flagged: "substrate"

  > substrate

- Before: `f169bbf9043232c1`

#### F-002 — interop.050:p:declare-substrate-with-ecosy

- Severity: warning
- Surface: http://127.0.0.1:8766/interop
- DOM path: `html > body > div > main > article:nth-of-type(1) > p:nth-of-type(8)`
- Source: `collaboration/20260803-ecosystem-portal/developers/open-media-peering-interop.md` at `Interop facet overlay`
- Undefined jargon flagged: "substrate"

  > substrate

- Before: `c8032b6081445489`

#### F-003 — interop.127:td:ecosystem-media-substrate-de

- Severity: warning
- Surface: http://127.0.0.1:8766/interop
- DOM path: `html > body > div > main > article:nth-of-type(2) > table:nth-of-type(3) > tbody > tr:nth-of-type(3) > td:nth-of-type(1)`
- Source: `collaboration/20260803-ecosystem-portal/collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md` at `Media Bundle Technique: Canonical Pathways Encoding (v1) > 4. Pathways formalization`
- Also present in: `collaboration/20260803-ecosystem-portal/collaboration-pathways/test/HYPOTHESES.md`
- Also present in: `collaboration/20260803-ecosystem-portal/developers/open-media-peering-interop.md`
- Also present in: `collaboration/20260803-ecosystem-portal/executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md`
- Undefined jargon flagged: "substrate"

  > Substrate

- Before: `4ab7846919e0d914`

#### F-004 — interop.128:td:substrate-class-for-openreel

- Severity: warning
- Surface: http://127.0.0.1:8766/interop
- DOM path: `html > body > div > main > article:nth-of-type(2) > table:nth-of-type(3) > tbody > tr:nth-of-type(3) > td:nth-of-type(2)`
- Source: `collaboration/20260803-ecosystem-portal/collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md` at `Media Bundle Technique: Canonical Pathways Encoding (v1) > 4. Pathways formalization`
- Undefined jargon flagged: "substrate"

  > Substrate

- Before: `02c372d5cdfbaf2e`

#### F-005 — pathways.019:p:cross-cutting-templates-for-

- Severity: warning
- Surface: http://127.0.0.1:8766/pathways
- DOM path: `section#ecosystem-pathways > p:nth-of-type(1)`
- Source: `None`
- Undefined jargon flagged: "substrate"

  > substrate

- Before: `4fd649bb7bf8a53b`

#### F-006 — pathways.026:p:ecosystem-media-substrate-de

- Severity: warning
- Surface: http://127.0.0.1:8766/pathways
- DOM path: `section#ecosystem-pathways > ul > li:nth-of-type(3) > p:nth-of-type(1)`
- Source: `collaboration/20260803-ecosystem-portal/collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md` at `Media Bundle Technique: Canonical Pathways Encoding (v1) > 4. Pathways formalization`
- Also present in: `collaboration/20260803-ecosystem-portal/collaboration-pathways/test/HYPOTHESES.md`
- Also present in: `collaboration/20260803-ecosystem-portal/developers/open-media-peering-interop.md`
- Also present in: `collaboration/20260803-ecosystem-portal/executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md`
- Undefined jargon flagged: "substrate"

  > Substrate

- Before: `4ab7846919e0d914`

#### F-007 — pathways.027:p:machine-readable-declaration

- Severity: warning
- Surface: http://127.0.0.1:8766/pathways
- DOM path: `section#ecosystem-pathways > ul > li:nth-of-type(3) > p:nth-of-type(2)`
- Source: `None`
- Undefined jargon flagged: "substrate"

  > substrate

- Before: `5930a87f7b03fcd9`

#### F-008 — strategy.047:h2:interoperability-without-sub

- Severity: warning
- Surface: http://127.0.0.1:8766/strategy
- DOM path: `html > body > div > main > article > h2:nth-of-type(4)`
- Source: `collaboration/20260803-ecosystem-portal/executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md` at `Interoperability without substrate merge`
- Undefined jargon flagged: "substrate"

  > substrate

- Before: `91fb708ade48d310`

#### F-009 — strategy.048:p:technique-and-timeline-inter

- Severity: warning
- Surface: http://127.0.0.1:8766/strategy
- DOM path: `html > body > div > main > article > p:nth-of-type(8)`
- Source: `collaboration/20260803-ecosystem-portal/executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md` at `Interoperability without substrate merge`
- Undefined jargon flagged: "substrate"

  > substrate

- Before: `5f608969dda7a0d3`

#### F-010 — strategy.059:p:openreel-role-reference-mit-

- Severity: warning
- Surface: http://127.0.0.1:8766/strategy
- DOM path: `html > body > div > main > article > p:nth-of-type(9)`
- Source: `collaboration/20260803-ecosystem-portal/executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md` at `Interoperability without substrate merge`
- Undefined jargon flagged: "substrate"

  > substrate

- Before: `4d202fb0f13007a4`

## Unmapped (2)

Findings whose flagged text was not located in an editable source. Reported rather than assigned to a plausible file.

- `naive-reader` on `pathways.019:p:cross-cutting-templates-for-`: flagged text not found in any editable source
- `naive-reader` on `pathways.027:p:machine-readable-declaration`: flagged text not found in any editable source
