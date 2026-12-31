# 08 — Client Discovery & Sizing Intake Checklist

Complete this worksheet in client-controlled storage, not in Git. Use it to select a pilot, not to promise capacity.

- [ ] **First task, owner and reviewer:** ___
- [ ] **Current alternative, monthly volume, time including review, error cost:** ___
- [ ] **Out of scope / actions the system must never take:** ___

For each workload, collect aggregate counts and token lengths without saving prompt content. Mark each estimate as measured or assumed. Use the [sizing worksheet](01-sizing-and-hardware.md) to turn these into test cases.

| Workload | Busy interval and calls/min | Input/output tokens (typical, p95) | Mean service seconds | Burst size | Required p95 first answer / completion |
|---|---|---|---|---|---|
| Staff chat | | | | | |
| Document analysis | | | | | |
| Code and agent calls | | | | | |
| Batch ingestion | | | | | |

---

## Section 1: Company Profile & Scale

- [ ] **Company Name & Industry Vertical:** _(Legal / Healthcare / Finance / Software / Manufacturing-AEC / Defense-Gov / Agency / Other)_
- [ ] **Total Employees:** ___
- [ ] **Expected Pilot Users (Month 1):** ___
- [ ] **Expected Full Rollout Users (Month 3–6):** ___
- [ ] **Department Breakdown:**
  - General Knowledge / Ops / Sales / HR: ___
  - Document-Heavy Analysts / Lawyers / Clinicians / Auditors: ___
  - Software Engineers / Data Scientists / DevOps: ___
- [ ] **Office & Remote Footprint:** Single HQ / Multiple offices / Remote via VPN? _(Note VPN bandwidth & latency for remote users.)_

---

## Section 2: Security, Isolation & Compliance Requirements

Use the [cloud safety guide](09-cloud-alternatives-and-safety.md) to decide separately for each workflow. Record categories and evidence references here, not real customer data or sensitive examples.

- [ ] **Why on-site or cloud?** Which requirement decides it: disclosure limits, offline availability, model capability, staffing or cost? ___
- [ ] **Permitted route:** On-site / approved cloud / separate local and cloud workflows / no AI pending approval: ___
- [ ] **Data boundary:** Allowed and prohibited data, including attached context, files, search results, outputs and logs: ___
- [ ] **If hosted:** Approved service, tenant, features, processing and support locations, subprocessors, training and retention terms, deletion and outage plan: ___
- [ ] **Approval record:** Named approver, evidence references, remaining risks, stop conditions and review date: ___
- [ ] **For on-site work, required isolation profile:**
  - [ ] **Tier A:** True physical air-gap (zero internet path, offline airlock updates only)
  - [ ] **Tier B:** Restricted LAN/VPN (no internet route from private services, staged updates)
  - [ ] **Tier C:** Split-Zone (zero-egress internal vault + sanitized external release / optional DMZ tier)
- [ ] **Regulatory & Contractual Mandates:** _(HIPAA, SOC 2, ISO 27001, GDPR, ITAR/EAR, FINRA/SEC, Legal Outside-Counsel Guidelines, Client NDAs)_
- [ ] **Identity Provider (SSO):** _(Entra ID / Okta / On-Prem Active Directory / LDAP / Keycloak / None yet)_
- [ ] **Offline dependencies:** Can users sign in and administrators patch, renew certificates and restore without a live cloud connection? ___
- [ ] **Source rights:** Who owns each source, how are grants verified, how quickly must revocations apply, and when must stale access be blocked? ___
- [ ] **Internal Permission Barriers:**
  - [ ] Matter-level / Client-level ethical walls required?
  - [ ] Department-level isolation (HR, Finance, Executive, Legal, M&A)?
- [ ] **Audit & Retention Policy:**
  - [ ] Must log full prompts/responses, or metadata/hashes only?
  - [ ] Required log retention period (e.g., 1 yr / 6 yrs / 7 yrs)?
  - [ ] Existing SIEM to forward logs to? _(Splunk / Wazuh / Elastic / Sentinel / None)_

---

## Section 3: Knowledge Sources & Data Landscape

List each approved source, including the local import path for cloud exports. Preserve access rules on all sources; exclude sources whose rules cannot be enforced.

| Data Source | System / import path | Approx. volume | Update frequency | Owner / permission expiry | Scans, tables or CAD? |
|---|---|---|---|---|---|
| 1. | | | | | |
| 2. | | | | | |
| 3. | | | | | |

- [ ] **Multimodal / Speech Needs:**
  - [ ] Vision/OCR for scanned documents, invoices, charts, or CAD blueprints?
  - [ ] Private meeting transcription / dictation (local Whisper)?
- [ ] **Company Glossary / Domain Jargon:** Does an acronym/terminology list exist, or do we build one in Phase 3?

---

## Section 4: Code Building, Agents & External Delivery Scope

- [ ] **Primary Languages & Frameworks:** _(TypeScript, Python, Java, C#, Rust, Go, Swift, SQL, Terraform, etc.)_
- [ ] **Current Git & CI Platform:** _(GitLab self-hosted / GitHub Enterprise / Bitbucket / Gitea / Cloud GitHub)_
- [ ] **IDEs Used by Developers:** _(VS Code / JetBrains / Xcode / Neovim / Cursor-style workflows)_
- [ ] **Desired Developer Capabilities:**
  - [ ] Fast local FIM autocomplete
  - [ ] Multi-file agentic coding (Continue / Cline / OpenCode / Aider)
  - [ ] Ephemeral sandboxed build & test runners for autonomous agents
  - [ ] Automated local PR review & test generation
  - [ ] Offline package mirrors (npm, PyPI, Docker, Maven, Cargo) & offline library docs
- [ ] **External Creation & Delivery Needs:**
  - [ ] Will teams ship external websites, SaaS products, mobile apps, or client deliverables built with this LLM?
  - [ ] Who can approve an export, which artifact types and destinations are allowed, and what evidence is required?
  - [ ] Need a separate **DMZ External Customer-Facing AI Tier** (e.g., public docs/support bot)?

---

## Section 5: Physical Site & Infrastructure Readiness

- [ ] **Server Room / Closet Available?** _(Dedicated cooled server room vs. quiet office rack cabinet)_
- [ ] **Available Power Circuits:** _(Standard 120V/230V 15A–20A office circuit vs. 208V/240V 30A datacenter PDU)_
- [ ] **Noise, cooling and rack limits:** Approved site, available rack depth, power per rack and cooling capacity: ___
- [ ] **Internal Network Speed:** _(1GbE / 10GbE / 25GbE+ backbone; managed switch VLAN availability)_
- [ ] **Existing Backup / NAS Infrastructure:** _(ZFS/Synology/TrueNAS/Veeam available, or include dedicated backup appliance in BOM?)_
- [ ] **Hardware Preference & Budget Envelope:**
  - [ ] Target CapEx range: ___
  - [ ] Existing desktops, workstations, rack servers, blade enclosures or accelerator clusters: ___
  - [ ] Per host: CPU RAM, unified memory if applicable, GPU model/count and memory per device, network and storage: ___
  - [ ] Supported OS editions, driver versions, licenses, offline requirements and support expiry: ___
  - [ ] Two [model candidates](10-model-comparison.md) and comparable [hardware quotes](11-hardware-and-prices.md) with date, currency, tax basis and exclusions: ___
  - [ ] Service hours, recovery time, maximum data loss and acceptable degraded mode: ___
  - [ ] Operating budget, support owner, power tariff and current expenses that can actually be retired: ___

---

## Section 6: Success Criteria & Pilot Benchmarks

Agree targets before installation and record results separately in the [pilot scorecard](07-delivery-playbook-and-operations.md). Examples:
1. _Example: 90%+ grounded accuracy with valid citations on a 100-question company eval benchmark._
2. _Example: No unauthorized retrieval or unapproved outward flow observed in the agreed tests, with evidence reviewed by InfoSec._
3. _Example: Reduce contract/RFP first-draft turnaround from 2 days to < 2 hours._
4. _Example: Enable 20 engineers with private IDE autocomplete + coding agents at < $X/month operating cost._
5. _Example: Ship external client web/API deliverables through an audited clean-room release gate._
