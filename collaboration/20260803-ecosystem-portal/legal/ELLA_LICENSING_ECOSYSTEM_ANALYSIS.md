---
title: "Ella Licensing Choices: Ecosystem Growth & Support Analysis"
subtitle: "Cross-reference of Novella's draft licensing model against alternatives and the Pathways collaboration bundle"
author: "Open Media Developer Ecosystem Portal"
date: "2026-08-20"
channel: "djat-novella-ecosystem-20260803"
source_documents:
  - "Ella Potential Licensing.pdf (Novella draft, 2026)"
  - "collaboration/20260803-ecosystem-portal (legal, strategy, pathways)"
  - "collaboration/20260603-120000 (third-way report, technique commons)"
---

# Executive summary

Novella's draft **Ella Potential Licensing** document proposes a deliberate **three-repo, three-license** architecture:

1. **MIT packages**: reusable UI and helpers (fully open, no strings)
2. **FSL core**: **F**air **S**ource **L**icense on orchestration, backend, and app assembly (source-available today; **Apache 2.0 after two years** per release; one competition restriction until conversion)
3. **Closed hosted service**: accounts, rendering, storage, collaboration, billing (funds development)

**FSL (Fair Source License)** is explained in the Reader's guide (below). In one line: it is **not** OSI open source today, but it is **readable, self-hostable, and commercially usable** code with a narrow anti-clone rule that expires on a fixed schedule.

It adds two honesty mechanisms the generative-video category often hides: **explicit Remotion peer licensing** (commercial obligation at 4+ people) and **refusal to call FSL "open source."**

This report evaluates that model against **ten plausible alternatives**, through two lenses:

- **Ecosystem growth**: contributors, integrators, enterprises, partners, and competitive dynamics
- **Support burden**: legal clarity, education, sales engineering, CLA/process overhead, and long-term trust

**Central finding (licensing):** The Ella draft is **well aligned** with the hybrid strategy in this collaboration bundle: open edges, monetized orchestration, guarded editorial moat. FSL/MIT/hosted/Remotion answer **vendor code and service** questions clearly.

**Central finding (Pathways, separate concern):** **Pathways license_terms and consent-scoped export** govern workflow data, training, and inference policy in ways **no code license** can replace. That is where **creator output rights**, **root context ownership**, and **anti-capture** actually live. Pathways is **in addition to** repo licensing, not a substitute for shipping the Ella PDF story.

**Recommendation:** Lead public messaging with the **three-tier code model** (MIT / FSL / hosted). Treat Pathways as a **distinct, optional-to-surface layer** that can be introduced **selectively and experimentally** (see section 7.6). Do not require an "all in" Pathways launch alongside open source. When you do introduce it, foreground **user-owned techniques, workstreams, and export policy** as the unique dimension Pathways adds.

---

# Reader's guide: FSL and the license landscape

This section defines terms for **repo and service licensing** (FSL, MIT, hosted, Remotion). **Pathways** is introduced separately in section 7. Do not conflate them: Ella licensing is easier to misread if **FSL**, **open source**, and **Pathways** are treated as one announcement.

## What FSL means

**FSL = Fair Source License**, a member of the **Fair Source** family (alongside related **delayed-open** models such as **BSL**, the Business Source License used by some devtools companies).

| Question | FSL answer (Ella draft) |
|----------|-------------------------|
| Can I read the core source? | **Yes** |
| Can I run and modify it locally? | **Yes** |
| Can I use it for commercial client work? | **Yes** |
| Can I self-host for my team or company? | **Yes** |
| Can I ship a **competing hosted Ella** and sell seats? | **No** (until that release converts) |
| Is it OSI "open source" while restricted? | **No.** Novella asks readers not to call it that |
| What happens after two years per release? | That release converts to **Apache 2.0** automatically |

**Why "Fair Source" and not "open source"?** Classic open source (MIT, Apache, GPL) grants broad rights **immediately** and without a competing-product carve-out. FSL trades **immediate universality** for **SaaS protection** while still allowing inspection, self-host, and commercial use of outcomes. The "fair" part is the bargain: community gets real access; the vendor keeps a **time-limited** shield against direct substitution of the hosted product.

**Background:** Delayed-open licenses emerged because many products are **expensive to host** (render, storage, sync) and **easy to clone as a service** once source is fully open. Sentry (BSL), Cockroach (BSL), and Fair Source / FSL are responses to **open-core + cloud margin** economics. This is not hiding code from users.

## How FSL differs from nearby options

- **MIT / Apache (OSI)**: Do anything with code **now**, including building a rival hosted product. Best for **utilities and interchange**; weak for protecting orchestration ARR unless moat lives elsewhere (Pathways, dataset, brand).

- **PolyForm**: Source-available **templates** (Noncommercial, Small Business, Free Trial, etc.). Novella's bundle uses PolyForm mainly as vocabulary for **cloud SKUs**; Ella picks **FSL** for the **readable core** because of the **fixed Apache conversion** narrative and Fair Source positioning.

- **AGPL**: Strong copyleft; **network use** can trigger share-alike. **Not viable** for Ella as shipped because **Remotion's terms** prevent licensing the combined app under AGPL honestly (PDF and bundle agree).

- **Invite-only non-commercial (Diffusion-style)**: Blocks **commercial creators** on the engine. Novella **explicitly rejects** this; agencies and paid social content are the wedge.

- **Fully closed**: Simplest vendor control; kills **self-host, audit, and contributor trust**. Ella rejects for core; hosted service remains closed.

- **Dual license (open + commercial)**: FSL-blocked uses buy a **commercial license**. PDF leaves terms unsettled; necessary **escape valve** but high support load until templated.

## Two framing layers (do not merge in one launch)

**Layer A: Licensing (Ella PDF).** What contributors and integrators may do with **Novella's repositories and hosted SKUs**.

**Layer B: Pathways (separate).** What users and partners may do with **editorial process, techniques, agent runs, and exports** produced inside the product.

```text
Layer A: NOVELLA/ELLA CODE (repos + hosted)
  MIT packages · FSL core · closed hosted · Remotion peer
  Question: "What may I do with their software?"

Layer B: CREATOR WORKFLOW DATA (Pathways)
  PathwayRuns · OTIO markers · license_terms · consent_scope · technique commons
  Question: "What may anyone do with my edits, recipes, and exports?"
```

FSL governs **Layer A**. It does **not** by itself answer whether Novella may train on your timeline, whether a fork may strip attribution from your techniques, or whether a platform may relabel your workflow as its own dataset. **Pathways governs Layer B.**

---

# 1. Scope and methodology

## 1.1 Primary source

The **Ella Potential Licensing** PDF (nine sections) defines permission tables, repo split, FSL competition boundary, Remotion dependency economics, two-year Apache conversion, rejected alternatives (MIT-everything, Apache-everything, AGPL, closed), CLA rationale, and open questions (Remotion packaging confirmation, MIT/FSL bucket line, commercial license terms).

## 1.2 Cross-reference corpus

Bundle artifacts referenced in this analysis (paths relative to the ecosystem portal bundle root):

- **License layering**: `legal/license-layering.md`  
  Four-layer model: OSI, cloud SKU, Pathways, Terms.

- **PolyForm decision guide**: `legal/polyform-decision-guide.md`  
  PolyForm variant map; rejection of Diffusion NC.

- **Open Media ecosystem strategy**: `executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md`  
  Hybrid OSS, ports, training substrate, partners.

- **Third-way report**: `../20260603-120000/executive-summaries/NOVELLA_PATHWAYS_THIRD_WAY_REPORT.md` (parent Novella collaboration bundle)  
  Third way; dataset moat; malus/clean-room limits.

- **Ella Application Playbook**: `novella-applications/APPLICATION_PLAYBOOK_ELLA.md`  
  Orchestration + ZTP + provenance encoding.

- **Partner boundaries**: `partners/mediabunny/`, `partners/artcraft/`  
  Sovereign partnership specs and invitations.

- **Technique commons**: `../20260603-120000/technique-commons/README.md` (parent Novella collaboration bundle)  
  Commons lifecycle vs code license.

## 1.3 Evaluation dimensions

**Ecosystem growth**

- Contributor funnel (drive-by → recurring maintainer)
- Integrator and agency adoption (client work, self-host)
- Enterprise procurement (legal review cycles, patent posture)
- Plugin and interchange long tail (OTIO, adapters, marketplace)
- Partner co-development (Mediabunny, ArtCraft, Remotion ecosystem)
- Fork/competitive dynamics and SaaS conversion

**Support burden**

- License literacy required of users and counsel
- Sales-assisted exceptions (commercial license desk)
- Dependency disclosure (Remotion, WebCodecs, model APIs)
- CLA and inbound contribution rights
- Incident response (license breach, competition disputes)
- Documentation surface area and drift risk

---

# 2. Novella's chosen model (detailed)

## 2.0 FSL core (Fair Source License): recap

The **FSL core** is the orchestration and application-assembly repository under **Fair Source License**. It is the middle tier between **MIT utilities** (left) and **closed hosted** (right). Users may treat it as **real software they can operate**; Novella treats it as **not yet fully open source** until each release's two-year clock converts it to Apache 2.0.

This is **Novella's license on Novella's code**. It is not the license on **your editorial decisions**, agent plans, or exported training bundles. See section 7 and the Reader's guide (Layer B).

## 2.1 Architecture

```text
[ MIT packages ]     UI, helpers: fully free
        +
[ FSL core ]         orchestration, backend, app assembly
                     read · modify · self-host · commercial use OK
                     restriction: no substitute hosted-Ella product until 2y conversion
        +
[ Remotion peer ]    dependency you install and license yourself (not vendored)
        +
[ Hosted service ]   accounts · render · storage · billing (closed; funds development)
```

## 2.2 Permission philosophy

| Allowed (green) | Restricted (red) |
|-----------------|------------------|
| Read, run, modify, self-host | Build a **substitute product** for hosted Ella |
| Commercial use and client work | Resell Remotion or bypass its license |
| Fork to learn/contribute | Mislabel FSL as OSI "open source" |
| Build **on top** and sell outcomes | (Implicit) Train/export editorial corpus without Pathways consent |

## 2.3 Economic thesis

**Paying hosted customers subsidize** MIT utilities and FSL core visibility. This mirrors the bundle strategy: **monetize orchestration** (storage, generation, sync), not the act of editing or local inspection of orchestration code.

## 2.4 Trust mechanisms

1. **Two-year Apache 2.0 conversion**: contractual, not discretionary; Apache chosen for **patent grant**
2. **Remotion as peer dependency**: not vendored; avoids misrepresenting redistribution rights
3. **"Ask before you build"**: reduces competition gray-zone support tickets
4. **CLA**: enables commercial exceptions and conversion promise on contributed lines

## 2.5 Pathways overlay (bundle premise not in PDF)

The collaboration bundle adds a **process layer** that stacks on code licenses:

| Layer | Mechanism | Example question it answers |
|-------|-----------|------------------------------|
| Code | MIT / FSL / closed | May I fork this repo? |
| Cloud SKU | Trial + commercial | May I use production hosted APIs? |
| Pathways | license_terms, consent_scope | May I export this edit session for training? |
| Terms | name_license | May I use this provenanced label? |

Ella's **Application Playbook** encodes orchestration through **ZTP synthesis boundaries**, **PathwayRun provenance**, and **consent markers**: the operational complement to the PDF's legal front door.

---

# 3. Alternative licensing models

## 3.1 Comparison matrix (summary)

Each model is analyzed in detail in sections 3.2–3.11.

- **A. MIT + FSL + closed hosted (chosen)**  
  Growth: high for integrators; moderate contributor funnel; strong SaaS funnel.  
  Support: medium-high (FSL + Remotion + Pathways literacy).  
  Fit: **primary recommendation**.

- **B. Full MIT (OpenReel-style)**  
  Growth: maximum fork/community velocity.  
  Support: low license support; high moat/support elsewhere.  
  Fit: poor for orchestration monetization.

- **C. Full proprietary / closed**  
  Growth: low trust; weak integrator adoption.  
  Support: low license complexity; high sales friction.  
  Fit: rejected in PDF; conflicts with read/self-host promise.

- **D. PolyForm Noncommercial / Strict**  
  Growth: poor for commercial creators.  
  Support: medium.  
  Fit: **rejected** (Diffusion pattern).

- **E. PolyForm Free Trial + commercial cloud**  
  Growth: good enterprise eval loop.  
  Support: medium; familiar to counsel.  
  Fit: viable for **hosted SKU**; FSL better for **readable core**.

- **F. AGPL-3.0 core**  
  Growth: strong ideology community; enterprise fear.  
  Support: high (network copyleft disputes).  
  Fit: **impossible** with Remotion terms (PDF correct).

- **G. Apache 2.0 everything**  
  Growth: high enterprise comfort.  
  Support: low.  
  Fit: **blocked** by Remotion + competition needs.

- **H. BSL / SSPL-style**  
  Growth: similar to FSL; SSPL toxic for cloud partners.  
  Support: medium-high.  
  Fit: FSL/Fair Source is **more legible** brand.

- **I. Dual license (open + commercial)**  
  Growth: strong enterprise revenue.  
  Support: **high** (license desk, negotiations).  
  Fit: partial: PDF's unsettled commercial license.

- **J. Invite-only NC engine (Diffusion)**  
  Growth: damages agency/commercial wedge.  
  Support: medium.  
  Fit: **explicitly rejected** by Novella plan.

---

## 3.2 Model A: MIT + FSL + closed hosted (chosen)

### Pros (growth)

- **Low friction on utilities**: MIT packages become npm-style building blocks; agencies embed UI without counsel calls
- **Self-host credibility**: teams can run FSL core internally without SaaS lock-in for orchestration logic
- **Commercial creator wedge preserved**: unlike NC licenses, client work and in-house production stay green
- **Competition carve-out protects SaaS ARR**: clear substitute-product line vs vague "no commercial"
- **Two-year conversion**: reduces **vendor abandonment fear**, important for broadcast-adjacent buyers
- **Honest labeling**: builds trust with sophisticated OSS audiences tired of open-washing

### Cons (growth)

- **Not OSI**: excludes Ella from "open source" marketing channels, conferences, and some foundation narratives
- **FSL competition clause gray zone**: "hosted Ella clone" vs "internal tool on FSL" requires **ask-before-build** (friction but intentional)
- **Remotion tax**: 4+ person orgs face **second license negotiation**; slows adoption vs pure MIT stacks
- **Repo boundary maintenance**: MIT/FSL bucket errors create **license contagion** risk if files move wrong direction
- **Fork does not fork moat**: FSL allows reading orchestration; **dataset/recipe moat** must live in Pathways + guarded Studio engines (PDF silent here)

### Pros (support)

- Permission table answers **80% of questions** without counsel
- Competition restriction is **narrower than NC**, with fewer edge-case denials
- CLA + conversion promise gives **single narrative** for contributors
- Peer Remotion model avoids **redistribution compliance** tickets

### Cons (support)

- Must educate: **FSL is not open source**, **Remotion is not a Novella license**
- Commercial license for FSL-blocked uses still **unsettled** (PDF). This creates sales backlog
- Two-track support: **community self-host** vs **hosted SLA**
- Pathways layer adds **second support corpus** if not unified in docs

---

## 3.3 Model B: Full MIT (OpenReel reference)

OpenReel ships **MIT full stack**, maximum openness, privacy-first CapCut alternative.

### Pros

- Fastest **star/fork/contributor** growth
- Simplest legal story; lowest **time-to-first-PR**
- Strong fit for **privacy and academic** narratives
- Interchange and plugins attract long-tail without gatekeepers

### Cons

- **Orchestration monetization weak**: hosting becomes optional, not necessary
- **Competitive cloning**: malus-style clean-room reimplementation of patterns, not just code
- **No default dataset/consent gate**: training exfiltration via exports unless Pathways added anyway
- **Remotion still external**: does not remove dependency cost; MIT on wrapper misleads less but dependency remains

### Verdict for Novella

OpenReel proves the **browser NLE medium**. Novella competes on **workflow, dataset, and orchestration business**: full MIT on Ella core **undermines** the stated plan unless Pathways + guarded Studio carry all moat (legally fragile alone).

---

## 3.4 Model C: Fully proprietary core

### Pros

- Maximum **short-term ARR protection** on orchestration IP
- Simplest **competition enforcement** story
- No source leakage of agent routing logic

### Cons

- Kills **self-host, learn, fix** promise (PDF rejects)
- Enterprise pilots stall on **black-box security review**
- No contributor community on core; **100% internal maintenance**
- Contradicts **Developer Ecosystem Portal** and partner attestation narrative

### Verdict

Appropriate only for **narrow SKUs** (e.g., specific cloud APIs), not Ella orchestration surface.

---

## 3.5 Model D: PolyForm Noncommercial / Strict (Diffusion pattern)

Diffusion moved to **invite-only NC** on engine, cited in bundle as **anti-pattern**.

### Pros

- Slows direct **commercial engine resale**
- Creates **scarcity aura** for early access

### Cons

- **Agencies and creators** are commercial users: primary Novella wedge damaged
- Invites **support resentment** ("am I allowed to cut this paid promo?")
- Does not stop **clean-room reimplementation** (malus thesis)
- PolyForm NC on **edges** repeats friction **without** Pathways process-IP upside

### Verdict

**Do not use** on plugins, adapters, or core orchestration readable by creators.

---

## 3.6 Model E: PolyForm Free Trial + commercial (cloud-first)

Bundle **recommends** this for **closed cloud SKUs**.

### Pros

- Familiar **trial → production** enterprise motion
- Keeps **source of revenue** on marginal cost (storage, render)
- Separates **evaluation** from **production** clearly for counsel

### Cons

- Less **developer love** than readable FSL core for orchestration
- PolyForm brand **less established** than Fair Source / FSL in creator communities
- Still needs **Pathways** for dataset/export

### Verdict

**Complement** FSL: PolyForm (or plain commercial EULA) for **hosted service**; FSL for **core repo**. Ella PDF already matches this split (FSL core + closed hosted).

---

## 3.7 Model F: AGPL-3.0

### Pros

- Strong **copyleft community** alignment
- Network use triggers share-alike: discourages **silent SaaS forks**

### Cons

- **Remotion incompatibility** (PDF correct): combined work cannot be honorably licensed
- Enterprise **legal veto** common; slows adoption
- AGPL on agent orchestration may **conflict with proprietary model weights / API keys** in combined deployments

### Verdict

**Not viable** for Ella as described.

---

## 3.8 Model G: Apache 2.0 everywhere

### Pros

- **Enterprise gold standard**: patent grant, clear patent retaliation
- Eventually matches **FSL end state**: could unify messaging

### Cons

- **Day-one competition**: no substitute-product delay
- **Remotion blocks** honest Apache grant on combined app
- Immediate fork of orchestration **without** SaaS conversion funnel

### Verdict

FSL → Apache 2.0 is **strictly better** for Novella than Apache day one.

---

## 3.9 Model H: BSL / SSPL

**Business Source License** and **SSPL** are delayed-open alternatives.

### Pros

- Similar **time-delayed openness** to FSL
- BSL used successfully by **Sentry, Cockroach** (enterprise familiarity in devtools)

### Cons

- **SSPL** triggers **hostile reactions** from cloud providers; bad for **partner ecosystem**
- BSL **parameter choices** (change date, additional use grant) require same care as FSL competition definition
- **Fair Source / FSL** branding in PDF signals **modern creator-audience** positioning

### Verdict

FSL (Fair Source family) is **preferable** to SSPL; **competitive** with BSL: choice is **marketing + counsel comfort**, not physics.

---

## 3.10 Model I: Dual license (open core + commercial)

PDF notes **commercial license** for uses FSL blocks: terms unsettled.

### Pros

- **Revenue from competitors** who want to ship overlapping products legally
- Common pattern (MySQL, Qt history) for **enterprise exceptions**

### Cons

- **High support load**: every edge case becomes negotiation
- **Pricing discovery** delays ecosystem partners
- Requires **strong CLA** (PDF has this) and clean **contribution tracking**

### Verdict

**Necessary safety valve** for FSL; should be **priced and templated** early to avoid support queue explosion. Pair with written **"ask before you build"** responses as pathway-attested records.

---

## 3.11 Model J: Diffusion invite-only NC

Already covered in D; bundle **explicitly rejects** for Novella strategy.

---

# 4. Dependency layer: Remotion as forcing function

Remotion is **not Novella's to license**. It structurally eliminates several "simple" models:

| If Novella claimed… | Reality |
|---------------------|---------|
| MIT entire app | Misrepresents **combined usable artifact** |
| AGPL entire app | **Cannot honor** with Remotion terms |
| "Free forever" stack | **Automators tier** ($0.01/render, $100/mo min) for video tools at scale |
| Vendored Remotion | **Prohibited**: derivative redistribution |

### Ecosystem implications

- **Honest docs grow trust**: PDF's loud Remotion section reduces **surprise churn** (support win)
- **4-person threshold** aligns with **small team indie** wedge but adds **step function** at growth: expect support tickets at team size 4
- **Peer dependency** preserves **direct Remotion relationship**: Novella avoids middle-man liability (good) but cannot bundle **one-click free** enterprise story (growth friction)

### Bundle gap

The ecosystem portal bundle encodes **ArtCraft `Render` routing** and **Mediabunny `MediaResolver`** but not **Remotion license class** in Ella playbook. **Recommendation:** extend `Ecosystem.Generation.ModelRoutingContract@v1` metadata with `render_engine_license_tier`.

---

# 5. Ecosystem growth tradeoffs (deep dive)

## 5.1 Contributor funnel

| Stage | MIT packages | FSL core | Closed hosted |
|-------|--------------|----------|-----------------|
| First PR | Easy | Requires CLA + competition awareness | N/A (internal) |
| Maintainer path | Low friction | Needs **commercial license** clarity for some employers | Employee-only |
| Drive-by docs fixes | Ideal target | Good for orchestration bugs | No |

**Design tradeoff:** Bias **move code toward MIT over time** (PDF open question) **accelerates contributor growth** but **widens competitive surface**. Keep orchestration glue in FSL until **commoditized**.

## 5.2 Integrator and agency adoption

**Winners:** Self-host + commercial client work greens + readable source for pipeline integration.

**Losers:** Agencies at **4+ headcount** must budget **Remotion + potential Ella hosted**; dual procurement.

**Mitigation:** Published **total cost of ownership** table; partner referrals to Remotion; Pathways export tiers for **client deliverables** without exposing training corpus.

## 5.3 Enterprise procurement

| Factor | FSL + 2y Apache | Full MIT | Closed |
|--------|-----------------|----------|--------|
| Patent posture | Apache after conversion; interim FSL counsel review | Apache/MIT familiar | Contract-only |
| Abandonment risk | **Low** (conversion promise) | Low | **High** (vendor lock) |
| Competition with vendor | Restricted | Unrestricted fork | N/A |
| Auditability | Source available | Source available | Black box |

FSL is **enterprise-viable** if counsel receives **competition definition in writing** and **Remotion separation** is documented.

## 5.4 Partner ecosystem (Mediabunny, ArtCraft, Remotion)

Bundle **sovereign partnership** model: **no repo merge**, shared Pathways contracts.

| Partner | License | Interaction with Ella model |
|---------|---------|----------------------------|
| Mediabunny | MPL-2.0 | Client media; adapter boundary; no conflict with FSL |
| ArtCraft | Open desktop + paid compute | Generation routing; complements FSL (not substitute hosted Ella) |
| Remotion | Commercial/source-available | **Hard dependency**; must stay peer, not bundled |

**Growth tradeoff:** Partners integrate at **port boundaries** (`MediaResolver`, `Render`): FSL core must expose **stable port APIs**, not internal classes, or partner onboarding support **explodes**.

## 5.5 SaaS conversion funnel

```text
Awareness (MIT utilities, docs, portal)
    → Evaluation (self-host FSL core, small team Remotion free)
        → Production (hosted service OR Remotion paid + self-host)
            → Expansion (storage, generation marketplace, team seats)
```

**Risk:** Self-host path may cannibalize hosted if orchestration UX parity is too high.

**Mitigation:** Monetize **marginal cost SKUs** (render farm, asset history, collaboration CRDT sync): aligned with PDF hosted column and bundle strategy.

## 5.6 Competitive dynamics and forks

| Threat | FSL defense | Pathways defense |
|--------|-------------|------------------|
| Hosted Ella clone | **Red zone**, enforceable | N/A |
| Internal fork for one studio | Green, supported | Consent on exports |
| Clean-room reimplementation (malus) | **Weak** | **Stronger** on attested recipes/runs |
| OTIO + proxy export training grab | Weak | **consent_scope** + export pathways |

**Implication:** Growth strategy must **not over-index on FSL** for moat. **Pathways + time-machine + technique commons** are the AI-era defense (third-way report).

---

# 6. Support burden tradeoffs (deep dive)

## 6.1 License literacy surface

Users must understand **four stories**:

1. MIT: do anything
2. FSL: compete restriction + 2y clock
3. Hosted: closed SaaS terms
4. Remotion: separate commercial relationship

**Support cost:** ~4× vs single MIT. **Mitigation:** permission table (PDF), portal legal routes, **single FAQ** with decision tree.

## 6.2 "Ask before you build" desk

PDF invites **written pre-clearance** for competition gray zone.

| Pros | Cons |
|------|------|
| Prevents expensive mistakes | Does not scale infinitely without staff |
| Builds partner trust | Response time becomes **SLA** expectation |

**Recommendation:** Templatize **three outcomes** (green / commercial license / red) and log in **PathwayRun** for audit trail: connects PDF practice to bundle encoding.

## 6.3 CLA overhead

PDF: bot on first PR, once per person.

| Pros | Cons |
|------|------|
| Enables conversion + commercial grant | Friction vs drive-by contributors |
| Standard for dual-license companies | Employer OSS review delays |

Acceptable for **serious orchestration contributors**; keep **MIT packages** CLA-light if legally viable to **split funnel**.

## 6.4 Commercial license (unsettled)

Until terms exist, **every FSL-blocked inquiry** becomes bespoke: highest support drag.

**Priority:** publish **price sheet or formula** + **scope template** (what constitutes substitute product).

## 6.5 Long-term promise support

Two-year Apache conversion is **automated promise**: support must track **release dates per version** publicly (release calendar page). Missed conversion **destroys trust** worse than never promising.

## 6.6 Pathways as support asset

When orchestration behavior is encoded as **Pathway templates** with `license_terms`:

- Support shifts from **email opinion** to **verify attestation**
- `sign_bundle.py verify` becomes **support tooling**
- Disputes reference **signed runs**, not memory

**Investment:** upfront pathway authoring reduces **recurring legal/support tickets** on training/export.

---

# 7. Pathways: cooperative ownership (in addition to repo licensing)

This section is **not** part of the Ella PDF licensing story. It describes what **Pathways uniquely adds** on top of MIT/FSL/hosted framing, especially **user ownership of root context, core techniques, workstreams, and every layer of process IP** that classic repo licenses never address.

The Ella PDF answers: **"What can you do with our code?"**  
Pathways answers: **"Who owns the workflow intelligence you produce, and under what terms may it travel?"**

That second question is the **anti-capture** layer. It extends the rights posture creators expect from open tools to **process, recipes, and editorial decisions**, not only to compiler source.

## 7.1 What Pathways is (high level)

**Pathways** is a framework for **versioned, attestable workflow templates** (YAML), **recorded executions** (PathwayRun JSON), and **machine-readable policy** (`license_terms`, `consent_scope`) bound to editorial artifacts (often via **OpenTimelineIO** markers).

It is **not** a replacement for MIT, FSL, or a SaaS EULA. It is a **parallel rights layer** for:

- **Techniques and meta-techniques** (how editors work, not just where cuts sit in time)
- **Agent orchestration steps** (what Ella ran, in what order, under what synthesis boundaries)
- **Export and training tiers** (what may leave the lockbox, for what purpose)
- **Commons lifecycle** (private draft → discoverable → progressive recovery → canon)

From the third-way report: Pathways is **private-by-default, cryptographically attestable, interoperable**. It is neither "open source everything" nor "platform owns all usage data."

## 7.2 The platform-capture problem Pathways targets

In typical creative SaaS:

- **Geometry** may export (OTIO, EDL, FCPXML) while **decision traces** stay inside the vendor cloud
- **Terms of use** claim broad **training and improvement** rights in prose users do not read
- **Forks and third-party clients** cannot verify **consent** or **lineage** on recipes
- **"Open source" the app** still leaves **dataset and workflow IP** undefined

Novella's time-machine and Ella's agent loops generate **high-value process data**: rejected generations, kept takes, re-prompts, consent moments, technique choices. Without a technical rights layer, **company capture defaults to ToS capture**, regardless of how friendly FSL is on repo code.

Pathways makes **policy explicit, granular, and verifiable** so creators can have **parity of rights over outputs** comparable to owning their project files, even when Novella operates hosted orchestration and monetizes storage/render.

## 7.3 Cooperative ownership mechanics (how users keep rights)

Pathways encodes **creator-centric defaults** and **progressive sharing**, not silent exfiltration.

### Private-by-default

Templates and runs start under terms such as **no_redistribution**. Your workflow recipes are **yours** until you promote or export them under narrower terms. The platform MAM may **store** assets you upload; **training and redistribution** require **Pathways-gated export**, not a blanket ToS grant.

### Explicit consent scopes

**consent_scope** on runs and OTIO markers states **permitted uses**: train, evaluate, redistribute technique, commercial fine-tune, canon merge, etc. Export pathways refuse bundles that lack required markers. **Inference can mirror training**: the same graph that blocks unauthorized training export can block model routes that violate stored policy.

### Technique commons (cooperative, not corporate)

The **technique commons** is a **lifecycle on pathways**, not a single OSS license:

- **Discoverable**: metadata public; runs still private; **attribution_required**, **fork_allowed** on your terms
- **Progressive recovery**: forks accrue **attribution and optional revenue_share_pct** to originators
- **Canon retired**: frozen reference versions with **canon_immutable** for stable interchange

No single company owns the methodology catalog: **creators retain provenance**; Novella operates infrastructure and optional marketplace SKUs. Partners (Mediabunny, ArtCraft) plug in at **ports** without merging repos or absorbing user technique rights by default.

### Attestation instead of trust-me PDFs

**Aqua seals**, bundle verification (`sign_bundle.py verify`), and **PathwayRun provenance** (`Pathways.Provenance.BindCommitToPathwayRun@v1`) let third parties check **integrity and lineage offline**. Disputes reference **signed artifacts**, not marketing language. That supports **the same cooperative guarantees across bundles** (Novella collaboration bundle, ecosystem portal bundle, and peer bundles via Pathways Trusted Peering).

## 7.4 Ella + Studio: same rights story for two surfaces

| Surface | What you produce | Pathways role |
|---------|------------------|---------------|
| **Novella Studio** | Cuts, bins, time-machine traces, editorial techniques | Editorial pathways, OTIO anchors, export tiers |
| **Ella** | Agent plans, tool loops, generative staging | ZTP boundaries, orchestration PathwayRuns, consent on agent steps |

Both share **Application Playbook** packaging and vendored **IDE core** pathways (provenance, anti-slop pipeline, longitudinal tracking). A user need not understand FSL vs MIT to understand: **my recipe exports carry my license_terms; the company's repo license does not automatically become my output license.**

## 7.5 What Pathways offers that FSL/MIT cannot

| Capability | Code license (FSL/MIT) | Pathways |
|------------|------------------------|----------|
| Fork orchestration repo | Yes / conditional | N/A |
| Own edit decision traces | Not specified | **Default yes**, private terms |
| Opt-in training contribution | Not specified | **consent_scope** required |
| Attribution on technique fork | Not specified | **license_terms** on template |
| Revoke or narrow reuse | Impractical at ToS level | **Export tier + commons state** |
| Prove what an agent did | No | **PathwayRun + ZTP audit** |
| Peer bundle without merge | No | **PTP overlay, cross-bundle anchor** |

**Malus / clean-room note:** Competitors may reimplement **patterns** from public behavior regardless of FSL. Pathways strengthens position on **attested recipes and consent-bounded datasets**, not on hiding UI code alone.

## 7.6 When and how to present Pathways (phased, not all-in)

**Novella does not need to lead with Pathways** when opening the "open source" conversation. The Ella PDF story (MIT utilities, FSL core, honest Remotion disclosure, hosted SKU) can stand **on its own** for developers, press, and early community.

Pathways is **extraordinarily differentiated**, but it can be **layered in selectively** rather than bundled into day-one messaging as if it were another repo license.

### What you can do first (without foregrounding Pathways)

- Ship and explain **MIT / FSL / hosted** using the permission table and Reader's guide framing in this report.
- Publish **self-host and commercial-use** greens for creators and agencies.
- Open **utility repos and interchange** for integrators.
- Keep **internal or partner-only** Pathways encoding (playbooks, bundle seals, export pathways) running without user-facing vocabulary.

This preserves clarity: **open source launch is not the same as a Pathways launch**.

### Lower-key and experimental surfaces (recommended middle path)

When you are ready to test narrative and UX without an "all in" commitment:

- **One curated webinar** with a **small focus group** drawn from each community you care about (e.g. generative editors, agent builders, post houses), mixing **Pathways concepts** with **Novella/Ella product**, not Pathways alone.
- **Partner or design-partner cohort** that sees **export tiers and consent_scope** on real workflows, under NDA or early-access terms if needed.
- **Developer docs appendix** titled around **"your techniques and exports"** rather than **"Pathways framework"**, linking to deeper material for those who want it.
- **Single vertical proof** (e.g. seal one real edit session, H-NOV-SEAL style) shown to trusted stakeholders before any broad claim.

Goal: learn **what language lands**, **what support burden appears**, and **what product hooks are needed**, without committing the whole brand to Pathways terminology on day one.

### What Pathways uniquely offers (why it is worth introducing at all)

When you do surface Pathways, the message is not "another license." It is **user sovereignty over process IP**:

| Dimension | Typical platform | Pathways posture |
|-----------|------------------|------------------|
| **Root context** | Locked in vendor cloud | User-owned runs; export with policy |
| **Core techniques** | Informal or ToS-grabbed | **license_terms** on templates; attribution and fork rules |
| **Workstreams / agent plans** | Opaque logs | **PathwayRuns**, ZTP boundaries, auditable steps |
| **Training use of edits** | Broad ToS grant | **consent_scope**; opt-in export tiers |
| **Commons contribution** | Platform-owned catalog | **Technique commons** lifecycle; creator provenance |
| **Cross-tool continuity** | Siloed | OTIO geometry + attested policy markers |

No repo license (FSL included) delivers this bundle of guarantees. That is the **serious story**: users can hold **the same class of rights over their output and methodology** that open source grants over **vendor source code**.

### Practical sequencing (suggested)

1. **Now:** Ella licensing clarity (Layer A).  
2. **Next:** Internal encoding + partner proofs (Layer B, backstage).  
3. **Then:** Targeted sessions with curated users (webinar / focus group).  
4. **Later:** Productized export/consent UX and optional commons marketplace language.  
5. **Ongoing:** Expand only as support and legal templates keep pace.

**Anti-pattern:** Announcing Pathways as if users must understand YAML templates, Aqua seals, and commons states before they can trust Novella's open source story. **Preferred pattern:** Open source first; **user-owned process IP** introduced as a **credible, verifiable** layer when Novella is ready to show it, not merely assert it.

## 7.7 Public narrative (Layer A + optional Layer B)

When both layers are eventually told together, a coherent story looks like this:

1. **We open the edges** (MIT packages, interchange, adapters) and **source-available the orchestration core** (FSL converting to Apache), so you are not locked out of the engine.
2. **We monetize orchestration margin** (hosted render, storage, sync). ArtCraft-shaped economics: free product, paid compute. We do **not** monetize your right to edit commercially.
3. **We do not claim your editorial intelligence by default.** When Pathways is visible in product, **your** techniques, runs, and exports carry **your** policy; training uses **opt-in, attributed** bundles.
4. **We attest what we can verify** (seals, OTIO inventory, pathway runs) so partners and future you can trust exports without trusting a slogan.

Company sustainability via **infrastructure and SKUs**. Creator sovereignty via **process licensing**. Two layers; **one product**; **not one press release**.

## 7.8 What code licenses cannot do (AI era)

From bundle polyform guide and third-way report:

- PolyForm/FSL **does not block** clean-room **pattern** reimplementation
- OSI edges **do not protect** editorial decision corpus without consent metadata
- **VELM/training value** lives in **process traces**, not compositor source alone

## 7.9 Ella Application Playbook alignment

`Experience.Ella.ApplicationPlaybook@v1` composes:

- **ZTP.Boundary.Declare**: deterministic vs synthesis steps (debuggable agents)
- **Pathways.Provenance.BindCommitToPathwayRun**: reproducible incidents
- Outside-in anti-slop pipeline: quality on **docs and portal**, not just code

**Growth implication:** Developers adopt Ella not only for license clarity but for **attested orchestration** interoperable with Studio time-machine exports.

## 7.10 Technique commons lifecycle

| State | Growth effect | Support effect |
|-------|---------------|----------------|
| Private draft | Low external surface | Minimal export tickets |
| Discoverable | Marketplace seed | Attribution questions |
| Progressive recovery | Revenue share community | Billing disputes |
| Canon retired | Stability for integrators | Immutable reference |

Code license (FSL) and commons state **operate independently**. Support docs must **cross-link both**.

---

# 8. Scenario analysis

## 8.1 Scenario: Indie creator (1–3 people)

- **Remotion:** free tier
- **Ella:** self-host FSL core; likely uses hosted render optionally
- **Growth:** MIT UI packages accelerate customization
- **Support:** low; permission table sufficient

## 8.2 Scenario: Mid-size agency (8 people, client work)

- **Remotion:** paid Company License required
- **Ella:** self-host OK; competition clause OK if not selling Ella substitute
- **Growth:** needs **TCO calculator** and **Remotion onboarding**
- **Support:** medium; procurement involvement

## 8.3 Scenario: Startup building "AI video editor"

- **If substitute for hosted Ella:** **commercial license or redesign**
- **If novel vertical (e.g., medical explainer pipeline):** likely green
- **Support:** high without templated clearance; **Pathways logged decision** helps

## 8.4 Scenario: Enterprise media company

- **Legal review:** FSL + Apache conversion + Remotion + CLA
- **Growth:** requires **security whitepaper**, **port documentation**, **H-NOV-SEAL-class proofs**
- **Support:** dedicated; worth **enterprise tier**

## 8.5 Scenario: Competitor (well-funded)

- **FSL:** cannot ship clone until conversion; may clean-room or buy commercial license
- **Pathways:** cannot absorb **attested editorial corpus** without consent
- **Growth impact:** competition moves to **orchestration UX + dataset**, not source tarball alone

---

# 9. Synthesis: design principles

1. **Separate Layer A from Layer B**: FSL/MIT/closed for repos; Pathways for runs, exports, training (introduce Pathways on a phased schedule, not as a day-one requirement).
2. **Monetize marginal cost, not inspection**: readable FSL core + paid hosted orchestration SKUs.
3. **Never mislabel**: MIT = OSI; FSL = source-available; hosted = commercial.
4. **Dependencies out loud**: Remotion peer model is a **feature**, not embarrassment.
5. **Time-bound openness**: 2y Apache reduces abandonment fear; publish release calendar.
6. **Ports, not internals**: partner growth at `MediaResolver`, `Render`, `Auth`, `ProjectStore`.
7. **Ask-before-build → written pathway**: scale gray-zone support with templates.
8. **Commercial license on shelf**: don't leave FSL exceptions undefined.

---

# 10. Recommendations

## 10.1 Keep (PDF choices validated)

- Three-repo MIT / FSL / hosted split
- FSL competition scope (substitute product, not commercial use)
- Two-year Apache 2.0 conversion with patent grant
- Remotion peer dependency and 4+ employee disclosure
- CLA for core contributions
- Honest non-OSI labeling for FSL

## 10.2 Add (bundle integration)

- **Add FSL row to license-layering.md** (Legal/docs): align legal docs with Ella draft.
- **Remotion + license tier in Ella playbook** (Product/pathways): close support gap.
- **Extend ModelRoutingContract metadata** (Pathways): render engine license class.
- **Publish commercial license template** (Legal/sales): reduce unsettled-terms support drag.
- **Release conversion calendar per version** (Eng/rel): trust maintenance for 2y promise.
- **Phased Pathways surfacing** (Product/community): open source launch without Pathways vocabulary; curated webinar/focus groups before broad claims (section 7.6).

## 10.3 Avoid

- PolyForm NC on creator-facing edges
- AGPL on combined Remotion stack
- Calling FSL "open source" in marketing
- Vendoring Remotion
- Relying on FSL alone for **training moat** without Pathways consent

## 10.4 Metrics for ecosystem health

- **MIT package download / fork count**: utility ecosystem growth
- **Self-host deploys (telemetry-opt-in)**: FSL adoption
- **Hosted conversion rate**: orchestration monetization
- **Remotion-related support tickets**: dependency education gap
- **Ask-before-build response time**: gray-zone desk load
- **PathwayRun exports with consent_scope**: dataset moat integrity
- **Commercial license inquiries closed**: dual-license maturity

---

# 11. Conclusion

The Ella draft licensing model is a **credible, internally consistent** implementation of Novella's hybrid open strategy. It trades **OSI purity** for **SaaS protection**, **creator commercial freedom**, and **long-term source availability**, while being unusually honest about Remotion costs and FSL labeling.

Against alternatives, it **dominates** NC and closed models for Novella's stated wedge, **beats** full MIT for orchestration monetization, and **matches** enterprise needs better than perpetual proprietary core **without** the abandonment risk of closed source.

The collaboration bundle's Pathways layer matters for **long-term** integrity: attested interoperability and **editorial intelligence** defense when code licenses alone are **necessary but insufficient**. Pathways is how **output and technique rights stay with editors** (cooperative ownership of process). Novella's FSL/MIT stack governs **company code** only. It is not a silent grab of workflow data.

**Net assessment:** **Proceed with the PDF architecture now.** Introduce Pathways **selectively and experimentally** (section 7.6), not as an all-in day-one obligation. Invest in **Layer A vs Layer B documentation**, **Remotion/Render encoding**, and **published commercial-license terms**. When Pathways surfaces publicly, lead with **user-owned root context, techniques, and workstreams** as the dimension no repo license provides.

---

# Appendix A: Document cross-reference index

- **Permission table (PDF)** → license-layering.md
- **Why not standard OSS (PDF)** → polyform-decision-guide.md; third-way report Part A
- **Remotion dependency (PDF)** → partners/mediabunny/INVITATION.md (ecosystem mention); gap: Ella playbook
- **Two-year promise (PDF)** → technique commons canon states (orthogonal mechanism)
- **CLA (PDF)** → Pathways.Provenance.BindCommitToPathwayRun@v1; collaborator pathways
- **Hosted service (PDF)** → strategy: cloud orchestration closed
- **Open questions (PDF)** → collaboration-pathways/test/HYPOTHESES.md (H-NOV-APP-ELLA, H-IDE-LONGITUDINAL)

# Appendix B: Glossary

- **FSL (Fair Source License)**: Source-available license with a **competing-use restriction** that **automatically converts** each release to **Apache 2.0** after a fixed delay (two years in Ella draft). Part of the **Fair Source** family; **not** OSI open source while restricted.

- **Fair Source**: Umbrella term for licenses that publish source with **limited use restrictions** and a **defined path** to full open source. Between closed source and immediate OSI openness.

- **BSL (Business Source License)**: Another delayed-open model (e.g. Sentry, Cockroach). Similar economics to FSL; different parameterization and branding.

- **PolyForm**: Family of **source-available** license **templates** (Noncommercial, Free Trial, etc.). Novella bundle references PolyForm for **cloud SKU** vocabulary; Ella core uses **FSL**.

- **OSI open source**: Licenses approved by the Open Source Initiative (MIT, Apache-2.0, GPL, etc.). Broad rights **immediately**, without Fair Source competition carve-outs.

- **Pathways**: Versioned YAML **workflow templates** with **license_terms**, recorded **PathwayRuns**, and **consent_scope**: a **process and output-rights** layer separate from repo licenses.

- **license_terms**: Machine-readable policy on a pathway template or run (e.g. attribution_required, fork_allowed, no_redistribution, revenue_share_pct).

- **consent_scope**: Explicit permission marker for export, training, and inference classes tied to OTIO or runs.

- **Technique commons**: Lifecycle states (private → discoverable → progressive recovery → canon) for **editorial techniques**; not one OSS license on all user content.

- **Third way**: Pathways + Aqua: **private-by-default attested recipes** plus open interchange (OTIO), vs classic OSS vs classic closed IP.

- **OTIO (OpenTimelineIO)**: Editorial **geometry** interchange (where cuts sit in time).

- **Ports**: Novella seam interfaces (MediaResolver, ProjectStore, SyncProvider, AssetCatalog, Auth, Render) where partners attach without repo merge.

# Appendix C: Source note

Analysis prepared for the Open Media Developer Ecosystem Portal bundle (`djat-novella-ecosystem-20260803`). Primary licensing draft: **Ella Potential Licensing.pdf** (Novella, 2026). This report does not constitute legal advice.
