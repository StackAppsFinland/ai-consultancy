# 07 — Pilot, decision and operations

Sell a decision before selling hardware. Agree on the deliverable and acceptance criteria at each stage. A recommendation to use ordinary search, improve document quality or keep the existing workflow is a valid outcome.

## Run the discovery conversation

Send the blank [fillable customer questionnaire](customer-discovery.pdf) or use the [editable questions](18-customer-discovery-questionnaire.md) in a meeting. Agree how the answers will be returned, who may read them and when to delete them. Keep responses in approved client storage, outside Git. Do not request production access or sample records at this stage.

Invite someone who does the work and someone who can change it. Walk through one fictional example from start to finish. Ask what the user would do with the answer, how they would check it and what happens if it is wrong. Use the [technical intake](08-client-intake-checklist.md) with IT and source owners for the gaps, not as a second customer survey.

| Answers | Decision to make | Evidence to request next |
|---|---|---|
| 01-06: task and current effort | Choose one frequent or costly problem. Compare a process fix, better search and an AI trial. | Baseline hours per month = monthly cases x minutes per case / 60. This is effort, not promised savings. Record estimates separately from measured figures. |
| 07-12: audience and sources | Choose a pilot group, languages and one or two sources. Use search for stable documents and an authorised lookup for current facts. | Representative formats, busy-period counts, source owner and allowed/denied role pairs. Test workload before sizing hardware. |
| 13-15: data and location | Rule out prohibited processing and support locations. Compare [on-site and cloud options](09-cloud-alternatives-and-safety.md) only within those limits. | Confirm restrictions, [privacy screening](13-gdpr-and-data-protection.md) and permitted data flow. If unresolved, use fictional material only or pause. |
| 16-18: authority and customers | Separate staff help, public guidance and [signed-in account views](17-customer-support.md). Identify the human decision maker. | Start read-only. Exclude account access until ownership checks are proven. Never infer permission from a requested feature. |
| 19-24: decision and budget | Agree trial scope, cost ceiling, operating owner and stop conditions, or recommend no trial. | Record baseline, target, reviewer, decision date and funding route in the scorecard. Mark unknown costs as assumptions, not zero. |

**Return a one-page recommendation** to the sponsor for correction before quoting:

- **Problem and scope:** ___ task, ___ users, ___ current effort, ___ explicitly excluded.
- **Options:** keep or improve today's process ___; proposed alternative ___; why it fits better ___.
- **Data and safeguards:** permitted sources and locations ___; forbidden uses ___; approvals still needed ___.
- **Trial:** permitted test material ___; success measure and target ___; stop rule ___; reviewer ___.
- **Costs and ownership:** estimated trial, rollout and monthly ranges with VAT basis ___; assumptions ___; service owner ___.
- **Decision:** proceed / narrow / resolve prerequisites / do not proceed. Next action, responsible role and date ___.

## Engagement stages

| Stage | Deliverable | Who decides whether to continue? |
|---|---|---|
| Discovery | Customer priorities, [technical intake](08-client-intake-checklist.md) and one-page recommendation | Sponsor, data owner and IT |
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
