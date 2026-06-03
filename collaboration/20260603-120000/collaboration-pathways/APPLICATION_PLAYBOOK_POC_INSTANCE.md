# Application Playbook — PoC Feedback Instance (djat-poc-20260602)

**Bundle:** Pathways × AAIS PoC Feedback  
**Journey:** [`Experience.Collaboration.OpenInvitation@v1`](pathways/Experience.Collaboration.OpenInvitation.v1.yaml)  
**Prepared for:** Tricia Wang / AAIS Society PoC project committee  
**Status guide:** [`../BUNDLE_STATUS_GUIDE.md`](../BUNDLE_STATUS_GUIDE.md)  
**Encoding pathway:** [`Collaboration.Meta.EncodeBundleStatus@v1`](pathways/Collaboration.Meta.EncodeBundleStatus.v1.yaml) (`pr_poc_status_vocabulary_clarity`)

This adapts the generic collaboration playbook to **this** instance. For technique canon see [`canon/COLLABORATION_BUNDLE_TECHNIQUE.md`](canon/COLLABORATION_BUNDLE_TECHNIQUE.md).

---

## Part I — What this bundle is

Structured feedback on the Proof-of-Control Cryptographic Verification Standard v0.1.0, plus a working demonstration that the **collaboration-bundle format** may serve as a cryptographic context anchor for dynamic model updates (H-POC-VALIDATE).

**Collaboration kind:** feedback / open invitation  
**Reciprocation required:** `false` — no return bundle owed

---

## Part II — Assembly (complete)

Steps already recorded in [`pathway-runs/`](../pathway-runs/):

1. [`Collaboration.Convergence.AssembleBundle@v1`](../pathway-runs/pr_genesis_bootstrap.json)
2. Origin export → [`assets/origin/`](../assets/origin/ORIGIN_MANIFEST.yaml)
3. Aqua bind → [`pr_poc_aqua_bind`](../pathway-runs/pr_poc_aqua_bind.json)
4. Context anchor + validation policy → `pr_poc_context_anchor`, `pr_poc_validation_policy`
5. Seal → [`pr_poc_seal`](../pathway-runs/pr_poc_seal.json)

**Current `collaboration_status`:** `ASSEMBLED`

---

## Part III — Pending investigation

| Field | Value |
|-------|-------|
| `investigation_status` | `pending` |
| `hypothesis_registry_status` | `pre-registered` |
| `blocking_on` | Nothing required from AAIS; reciprocation welcome, not required |
| `singular_hypothesis` | H-POC-VALIDATE (design_pending) |
| `sole_signatory` | Tricia Wang — [`meta/bundle-validation-policy.v1.yaml`](meta/bundle-validation-policy.v1.yaml) |

Steps: [`Collaboration.Investigation.DeclarePending@v1`](pathways/Collaboration.Investigation.DeclarePending.v1.yaml)

---

## Part IV — Proof experiments (mostly unilateral)

Hypotheses: [`test/HYPOTHESES.md`](test/HYPOTHESES.md) — H-POC-VALIDATE + H-POC1..H-POC10 + PC-POC-*

Investigation index: [`proof-results/index.yaml`](../proof-results/index.yaml) (all `not_run` / `design_pending` at issue)

Steps: [`Collaboration.Proof.RunUnilateralExperiment@v1`](pathways/Collaboration.Proof.RunUnilateralExperiment.v1.yaml)

**Policy validation loop (separate slot):** [`Collaboration.Validation.DynamicUpdateProofLoop@v1`](pathways/Collaboration.Validation.DynamicUpdateProofLoop.v1.yaml) → proof in [`assets/validation-proof/`](../assets/validation-proof/)

---

## Part V — Hypotheses, seal, and fate

Pre-register: [`Collaboration.Investigation.PreRegisterHypotheses@v1`](pathways/Collaboration.Investigation.PreRegisterHypotheses.v1.yaml)  
Evaluate: [`Collaboration.Investigation.SealOrInvalidateBundle@v1`](pathways/Collaboration.Investigation.SealOrInvalidateBundle.v1.yaml)

| `collaboration_status` | Meaning |
|------------------------|---------|
| `ASSEMBLED` | Convergence repo complete; experiments pending (**now**) |
| `SEALED` | Unilateral hypotheses confirmed; investigation resolved |
| `INVALIDATED` | A structural falsifier fired |
| `INCONCLUSIVE` | Reciprocal-only hypotheses unanswered — not failure |

**This instance:** `ASSEMBLED` at issue; **SEALED is reachable on unilateral experiments alone** without AAIS reply.

---

## Part VI — Verify vs validate (reader checklist)

1. **Verify bytes:** `python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260602-160000` → anyone
2. **Run H-POC*:** write to `proof-results/unilateral/` → open investigator
3. **H-POC-VALIDATE:** write to `assets/validation-proof/` + sole signatory confirmation → policy authority only

Full matrix: [`BUNDLE_STATUS_GUIDE.md`](../BUNDLE_STATUS_GUIDE.md)

---

## Part VII — Reciprocation (optional)

If AAIS chooses to reply, the reciprocal collaboration is itself a self-describing bundle in the same lineage.

Steps: [`Collaboration.Reciprocation.AssembleReturnBundle@v1`](pathways/Collaboration.Reciprocation.AssembleReturnBundle.v1.yaml)

---

*Machine-readable status: [`meta/bundle-status.v1.yaml`](meta/bundle-status.v1.yaml)*
