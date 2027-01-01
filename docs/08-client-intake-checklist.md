# 08 — Client Discovery & Sizing Intake Checklist

**Consultant and IT follow-up.** Start with the [customer questionnaire](18-customer-discovery-questionnaire.md) or [fillable PDF](customer-discovery.pdf). Carry answers forward, verify estimates and ask only the remaining technical questions. Complete this worksheet in client-controlled storage, not in Git. Use it to select a pilot, not to promise capacity.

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
- [ ] **Market:** Finnish contracting entity, Business ID (Y-tunnus), delivery sites and any other EU countries in scope: ___
- [ ] **Languages:** Source, user, training and support languages; reviewers for Finnish, English, Swedish or other required languages: ___
- [ ] **Procurement:** Private purchase, framework agreement or public tender; [Finnish and EU requirements](12-finland-and-eu.md): ___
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
- [ ] **Applicable rules:** GDPR, Finnish data protection and employment law, EU AI Act, NIS2 implementation, DORA, sector rules, security classifications and client agreements as applicable: ___
- [ ] **Identity Provider (SSO):** _(Entra ID / Okta / On-Prem Active Directory / LDAP / Keycloak / None yet)_
- [ ] **Offline dependencies:** Can users sign in and administrators patch, renew certificates and restore without a live cloud connection? ___
- [ ] **Source rights:** Who owns each source, how are grants verified, how quickly must revocations apply, and when must stale access be blocked? ___
- [ ] **Internal Permission Barriers:**
  - [ ] Matter-level / Client-level ethical walls required?
  - [ ] Department-level isolation (HR, Finance, Executive, Legal, M&A)?
- [ ] **Audit & Retention Policy:**
  - [ ] Must log full prompts/responses, or metadata/hashes only?
  - [ ] Documented purpose, retention period and deletion owner for each log type: ___
  - [ ] Existing SIEM to forward logs to? _(Splunk / Wazuh / Elastic / Sentinel / None)_

---

## GDPR screening before data access

Use the [GDPR checklist](13-gdpr-and-data-protection.md). Record decisions or references, not personal records. Include user accounts and operational logs even if the source collection is public.

- [ ] People affected, data categories, purpose and Article 6 basis per activity; Article 9 or 10 conditions where relevant: ___
- [ ] Controller, processor, subprocessors, privacy contact, required contracts and notices: ___
- [ ] DPIA screening outcome, significant automated decisions, outstanding actions and authorising owner: ___
- [ ] Storage, inference, backup and support locations; Finland-only contractual limits and any non-EEA transfer assessment: ___
- [ ] Retention and deletion by copy, correction and access request process, restore checks and breach contacts: ___
- [ ] Approved for the pilot / excluded until resolved / not applicable with reasons; review date: ___

## Section 3: Knowledge Sources & Data Landscape

List each approved source, including the local import path for cloud exports. Preserve access rules on all sources; exclude sources whose rules cannot be enforced.

| Data Source | System / import path | Approx. volume | Update frequency | Owner / permission expiry | Scans, tables or CAD? |
|---|---|---|---|---|---|
| 1. | | | | | |
| 2. | | | | | |
| 3. | | | | | |

- [ ] **Expert knowledge:** Who can walk us through a difficult case, an exception and a decision that must be escalated? Where will approved corrections live? ___
- [ ] **External knowledge:** Publishers, supplier bulletins, standards, legislation, datasets and approved languages. What can be copied under licence, who stages updates and when does a snapshot expire? ___
- [ ] **Current facts:** Which [database or API lookups](15-knowledge-sources-and-connectors.md) need live results? Allowed fields, sites, freshness limits, permission checks and outage behaviour: ___
- [ ] **Source conflicts:** Which record governs each claim? Who reconciles disagreements, withdrawals and translation changes? ___
- [ ] **Multimodal / Speech Needs:**
  - [ ] Vision/OCR for scanned documents, invoices, charts, or CAD blueprints?
  - [ ] Private meeting transcription / dictation (local Whisper)?
- [ ] **Company Glossary / Domain Jargon:** Does an acronym/terminology list exist, or do we build one in Phase 3?

---

## Section 4: Code Building, Agents & External Delivery Scope

For each [in-house agent](16-in-house-agents.md), record these answers even if the agent never writes code:

- [ ] **Soul:** Department, owner, intended users, language, style, example good response and when to defer to a person: ___
- [ ] **Skills:** Named procedure, required inputs, expected evidence and a case where the skill should not be used: ___
- [ ] **Authority:** Permitted collections and read tools, prohibited actions, named approver for any write and permitted handoff recipients: ___
- [ ] **Memory and operation:** Session boundary, any justified persistence, expiry, tool-call budget and who can disable or roll back the agent: ___

For software teams and external delivery:

- [ ] **Primary Languages & Frameworks:** _(TypeScript, Python, Java, C#, Rust, Go, Swift, SQL, Terraform, etc.)_
- [ ] **Current Git & CI Platform:** _(GitLab self-hosted / GitHub Enterprise / Bitbucket / Gitea / Cloud GitHub)_
- [ ] **Engineering search:** Which Jira projects, Confluence wiki spaces, GitHub or Bitbucket repositories and pull requests may each team search? Which require approved exports? ___
- [ ] **Release evidence:** GitHub Actions, Bitbucket Pipelines or other CI; how do we match the tested revision to an artifact, environment and current deployment? ___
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
  - [ ] [Customer support chatbot](17-customer-support.md): approved public articles, languages, support model location and human escalation route: ___
  - [ ] Signed-in self-service: existing portal, identity provider, customer-facing API, permitted account fields and owner of access decisions: ___
  - [ ] Which questions currently require several teams? Baseline correct resolutions, transfers, repeat contacts and time per case: ___

---

## Section 5: Physical Site & Infrastructure Readiness

- [ ] **Server Room / Closet Available?** _(Dedicated cooled server room vs. quiet office rack cabinet)_
- [ ] **Available power:** Facilities-confirmed 230 V single-phase or 400 V three-phase supply, usable kW, redundancy and UPS capacity: ___
- [ ] **Noise, cooling and rack limits:** Approved site, available rack depth, power per rack and cooling capacity: ___
- [ ] **Internal Network Speed:** _(1GbE / 10GbE / 25GbE+ backbone; managed switch VLAN availability)_
- [ ] **Existing Backup / NAS Infrastructure:** _(ZFS/Synology/TrueNAS/Veeam available, or include dedicated backup appliance in BOM?)_
- [ ] **Hardware Preference & Budget Envelope:**
  - [ ] Capital budget in EUR excluding VAT, applicable VAT and total cost to the buyer: ___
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
4. _Example: Enable 20 engineers with private IDE autocomplete and coding agents within the agreed monthly EUR budget._
5. _Example: Ship external client web/API deliverables through an audited clean-room release gate._
