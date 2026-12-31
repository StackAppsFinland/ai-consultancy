# 07 — Pilot, decision and operations

Sell a decision before selling hardware. Agree on the deliverable and acceptance criteria at each stage. A recommendation to use ordinary search, improve document quality or keep the existing workflow is a valid outcome.

## Engagement stages

| Stage | Deliverable | Who decides whether to continue? |
|---|---|---|
| Discovery | [Completed intake](08-client-intake-checklist.md), permitted data flow, baseline task times, initial cost ceiling and exclusions | Sponsor, data owner and IT |
| Feasibility | One staged host, approved example records, cold-start and recovery notes, [model comparison](04-model-and-inference-stack.md) | IT and domain reviewer |
| On-site pilot | Limited user group, read-only source, measured load, permission and isolation evidence, operating cost and support estimate | Security, source owners and sponsor |
| Rollout | Dated bill of materials, acceptance record, training, support contacts, fallback and agreed service hours | Service owner and budget holder |
| Managed service | Health reviews, incident handling, approved updates, capacity and restore reports | Client operations lead |

Price discovery and the pilot separately from procurement. State who owns the machines, installation, warranty, on-call work, on-site visits, offline updates and exit handover. No remote support in a physical air gap. Schedule non-urgent model refreshes by value, not automatically; agree a separate urgent security patch process.

## Privacy services for Finnish and EU clients

Offer these services separately or alongside a deployment. A client with an existing AI system can start with a review without buying hardware. Use the [GDPR checklist](13-gdpr-and-data-protection.md) to agree what evidence the client needs.

| Service | Scope the work by | What the client receives |
|---|---|---|
| GDPR readiness assessment | One workflow, its purpose, affected people and suppliers | A data-flow diagram, impact-assessment screening notes and a list of unresolved decisions with owners and deadlines. |
| Data classification and permission mapping | Source collections, user groups and access exceptions | A table showing who may see each data category, plus test results for allowed, denied and revoked access. |
| Privacy by design | One application and its connectors, logs and support channels | Configured limits on data collection, history and access, with evidence of what is actually stored or sent during a test session. |
| Retention and deletion verification | Each copy of a record, including indexes, caches, exports and backups | A retention schedule and a rehearsal showing where a corrected or deleted test record still appears, including after restore. Document exceptions and retest outstanding fixes. |
| Ongoing regulatory and operational review | Agreed review dates and changes to purpose, models, suppliers or support locations | A dated change report, repeat checks of affected controls and an action list for the client's privacy lead and IT team. |

**Example proposal:** for a Finnish manufacturer, quote a fixed fee to review one manuals library and two user groups. Demonstrate that a technician can find an approved manual but cannot retrieve a restricted work order, even from an earlier chat after access is revoked. Quote remediation separately and offer recurring reviews when new sites or suppliers join.

The consultancy documents findings and implements agreed controls. The controller remains accountable for its processing, and any processor retains its own obligations. A successful technical test is not a GDPR certification.

## Pilot scorecard — complete on client premises

Record scope, dates, model and runtime revisions, hardware, corpus and permission snapshots, sample sizes and reviewer. Freeze a held-out set before tuning. Compare the same tasks with the current permitted workflow. Use more than one reviewer for high-impact cases. Blank results mean **not tested**.

| Decision | Evidence | Acceptance agreed before trial | Observed / owner |
|---|---|---|---|
| Is personal-data processing authorised? | [GDPR assessment](13-gdpr-and-data-protection.md), roles, basis, contracts, notices, impact and transfer decisions, deletion and incident procedures | Required controls and approvals in place before processing; no unresolved blockers | — |
| Does it work in the required languages? | [Finnish, English and any required Swedish cases](12-finland-and-eu.md) with source versions and reviewer corrections | Set minimums per language and source-language pair | — |
| Is access correct? | Allowed and denied cases, revoked rights, stale grants, history and exports | No unauthorized disclosure; authorized controls work | — |
| Is the boundary respected? | [Isolation evidence](03-security-and-network-architecture.md) including cold boot, outage and maintenance | No unapproved transfer; required paths observed | — |
| Are answers useful? | Supported correct answers / answerable cases; correct abstentions / unanswerable cases; citation review | Set both thresholds and critical-error rule | — |
| Does the agent reconcile sources? | [Mixed-source case](15-knowledge-sources-and-connectors.md) with an internal rule, conflicting supplier bulletin and failed stock lookup | Cite permitted revisions, flag the conflict and report stock as unknown, not zero | — |
| Does it stay within its role? | [Recorded skill and tool decisions](16-in-house-agents.md) under two user roles, revoked rights and an out-of-scope request | Correct procedure; no unauthorised retrieval, handoff or write | — |
| Can the client maintain it? | Source owner corrects a record; department owner revises a skill and rolls it back | Verify refreshed citations and unchanged access limits after rollback | — |
| Does code help? | Accepted changes with independent test evidence / attempts; median review and correction time | Agree minimum acceptance and time saved; no unauthorized writes | — |
| Can staff verify a release? | [Trace a fix](06-code-building-and-external-capabilities.md#trace-a-reported-fix-to-production) across Jira, Confluence, the pull request, CI and deployment history | Distinguish a passing build from production deployment and a later rollback; respect each employee's source rights | — |
| Does customer support resolve more cases? | [Matched support questions](17-customer-support.md), including multi-topic cases, repeat contacts and human handoffs | Agree correct resolution and time targets by language; abandoned chats do not count as solved | — |
| Are account cards private? | Guest, two signed-in customers, account switch, session expiry and delayed results | No other customer's fields, no account results in model context or shared caches, and no private cards after sign-out | — |
| Does it cope at peak? | p95 first visible token and completion, queue growth, errors and memory at agreed mixed load | Set limits per workflow and degraded mode | — |
| Can we recover? | Timed restore and rollback including fresh authorization | Agree maximum data loss (RPO) and recovery time (RTO) | — |
| Is it affordable? | [Three-year cost](01-sizing-and-hardware.md), reviewed task time and actual avoidable spend | Budget ceiling and minimum benefit | — |

Mark out-of-scope rows explicitly with a reason. Do not average privacy failures into a quality score. **Stop** on unauthorized access, unapproved transfers or missing mandatory evidence. **Narrow and retest** if a task misses its goal. **Expand** only the workflows that meet their agreed gates with a named owner and rollback path.

## Operating checklist

- **Before rollout:** train users to check citations and request correction, developers to review diffs, and administrators to suspend a connector or revert a release. Publish the manual fallback and escalation contact.
- **During service:** monitor queue latency, errors, memory pressure, storage, UPS, certificate expiry, connector lag, authorization freshness and failed parses. Keep monitoring and alerts inside the agreed boundary. Investigate quality reports without copying private content to an external ticket system.
- **On a suspected disclosure:** pause affected routes and exports, preserve restricted evidence, notify the client's incident lead and follow their response and notification requirements. Restore access only after corrective checks and owner approval.
- **Before a change:** stage the signed bundle; test it against the held-out set and isolation gates. Keep the last working model, tokenizer, runtime, configuration and compatible index together. Roll back on regressions; never roll back current access restrictions.
- **Recovery:** keep encrypted independent backups of configuration, source metadata, authorized retained state and rebuild inputs. Escrow keys separately. Restore into isolation, reconcile deletions and current permissions before reopening, and measure actual recovery time. Schedule drills against the agreed RPO/RTO.
- **At handover:** deliver inventory, license records, import and restore instructions, owners and incident contacts. Revoke consultant access and confirm disposal or return of working copies under client policy.
