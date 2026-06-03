# Bundle Status Guide — djat-novella-20260603

**Audience:** Gasper Chiaramonte, Novella team, offline verifiers  
**Canonical index:** [`collaboration-pathways/meta/bundle-status.v1.yaml`](collaboration-pathways/meta/bundle-status.v1.yaml)

---

## Status at a glance

| Layer | Current value | Meaning |
|-------|---------------|---------|
| **Integrity** | run `verify` | Bytes + Ed25519 signature |
| **Bundle lifecycle** | `ASSEMBLED` | Outbound issued; Gasper lockbox pending |
| **Investigation** | `pending` | H-NOV-SEAL not yet run by counterparty |
| **Hypothesis registry** | `pre-registered` | H-NOV-* filed before proof |
| **Reciprocation** | `required` | Gasper must return lockbox bundle |

```bash
python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260603-120000
```

---

## Layer 1 — Verify (binary)

| Result | Meaning |
|--------|---------|
| `verify: OK` | Manifest + signature match |
| verify fails | Do not trust contents |

**Does not prove:** Novella adoption, H-NOV-SEAL success, or legal endorsement.

---

## Layer 2 — H-NOV-SEAL (`design_pending`)

Primary investigation. See [`collaboration-pathways/test/HYPOTHESES.md`](collaboration-pathways/test/HYPOTHESES.md).

| State | Meaning |
|-------|---------|
| `design_pending` | Spec + stubs encoded; Gasper has not returned lockbox |
| `passed` | Reciprocal bundle verifies; criteria met |
| `failed` | Falsifier triggered |

---

## Layer 3 — Reciprocation

| Field | Value |
|-------|-------|
| `reciprocation_required` | `true` |
| Expected artifact | `collaboration/YYYYMMDD-HHMMSS-reciprocal/` |
| Guide | [`assets/validation-proof/GASPER_LOCKBOX_SPEC.md`](assets/validation-proof/GASPER_LOCKBOX_SPEC.md) |

---

## Lifecycle states

`ASSEMBLED` → `SEALED` | `INVALIDATED` | `INCONCLUSIVE`

Outbound bundle may be `verify: OK` while investigation remains `pending`.
