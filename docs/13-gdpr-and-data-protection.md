# 13 - GDPR for private and hosted AI in Finland

**Keeping a model on site can reduce disclosure. It does not make processing lawful by itself.** A Finnish company can run an entirely offline model and still expose personal data by indexing staff files too broadly, retaining prompts indefinitely or using an assistant to monitor employees.

Use this checklist with the client's privacy lead and data protection officer (DPO), where appointed. Record decisions in client-controlled storage. This is a planning aid, not a compliance certificate or legal opinion. Article references below are to the [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng). In Finland also check the [Data Protection Act 1050/2018](https://www.finlex.fi/fi/lainsaadanto/2018/1050) and applicable sector law.

## Worked example: finding a replacement part

The service team wants to ask questions in Finnish about English maintenance manuals. The manuals sit in a shared folder alongside work orders containing customer names, home addresses and technicians' notes.

- **First pilot:** import only approved manual revisions and parts tables. Do not copy the whole folder. Prefer the equipment model and revision over a customer record or traceable serial number.
- **Remaining personal data:** sign-in identifiers, IP addresses, access logs, author names and free-text questions may still identify people. Review these separately, even if the manual itself contains no personal data.
- **New request:** if management later asks which technician made the most mistakes, stop and reassess. This is a different purpose, not a routine reporting feature. Check Finland's [Act on the Protection of Privacy in Working Life 759/2004](https://www.finlex.fi/fi/lainsaadanto/2004/759), including necessity and applicable staff information or consultation requirements. Do not assume employee consent cures unnecessary processing.

## Before importing data

| Decision | Evidence the client should keep |
|---|---|
| Purpose and lawful basis (Arts. 5-6) | Who is affected, what the assistant does, why the data is necessary and the legal basis for each purpose. Distinguish search, usage logging, evaluation and training. Check compatibility of reuse. If relying on legitimate interests, document purpose, necessity and balancing against people's rights. |
| Sensitive information (Arts. 9-10) | Flag health, biometric identification, trade union and other special-category data. Identify an Article 9 condition in addition to an Article 6 basis. Separately check legal authority and safeguards for criminal convictions and offences. Exclude these records until resolved. |
| Responsibilities (Arts. 24, 26, 28-30) | Identify who determines purposes and essential means, who acts on instructions and any joint decisions. Update records of processing where required. Record support providers, subprocessors, permitted countries and contract references. |
| Notices and choices (Arts. 12-14) | Explain the use to affected people, including those mentioned in documents who never sign in. Cover recipients, retention, transfers, rights and contact routes. Provide understandable language versions and document any applicable exception. |
| Risk assessment (Arts. 35-36) | Record the screening outcome and reasons. Complete a data protection impact assessment (DPIA) **before** likely high-risk processing. Consult the DPO where appointed. If high risk remains despite safeguards, consult the competent supervisory authority before proceeding. |
| Decisions about people (Art. 22) | Flag solely automated decisions with legal or similarly significant effects, such as credit refusal. Check whether an exception and required safeguards apply. A person who merely accepts the model's decision is not meaningful human review. Assess AI Act requirements separately. |

Check the [Finnish Ombudsman's DPIA list](https://www.tietosuoja.fi/en/organisations/assess-risks-and-impacts/impact-assessment/list-of-processing-operations-which-require-dpia/) and [EDPB guidance](https://www.edpb.europa.eu/documents/guideline/data-protection-impact-assessments-high-risk-processing_en). The list is not exhaustive. Combining datasets, systematic monitoring, vulnerable people, sensitive records and large-scale profiling deserve particular attention. A small pilot is not automatically exempt.

## What the consultancy is responsible for

The client normally determines why its records are used. If the consultancy processes personal data on the client's instructions, for example during ingestion, troubleshooting or managed support, put an Article 28 agreement in place before that processing. An NDA alone is insufficient. A hardware sale without personal-data processing is different. Determine roles from the actual work, not the invoice description.

The agreement should cover instructions, confidentiality, security, subprocessor approval and equivalent obligations, assistance with rights requests, assessments and incidents, audit evidence, and return or deletion at exit subject to applicable legal duties. Define whether support staff can see prompts, screenshots or memory dumps. Keep such material out of ordinary vendor tickets.

Do not reuse client prompts or examples to improve the consultancy's products by default. Determining an independent purpose can make the consultancy a controller for that activity. Reassess authority, legal basis, notices and contracts first.

## Finland, the EEA and remote access

The GDPR does not generally require Finnish hosting. A contract, classification rule or sector requirement can be stricter. Record the location of inference, embeddings, storage, backups, administration, telemetry and support, not just the billing address.

| Arrangement | Question to resolve |
|---|---|
| On-site in Finland | Can external technicians, remote management services, crash reports or warranty returns expose personal data outside the chosen boundary? |
| Hosted elsewhere in the EEA | Is the location permitted by contract? Who can access it, and where are the subprocessors and failover services? Moving within the EEA alone is not a Chapter V transfer. |
| Finnish server with support by a separate organisation outside the EEA | Making data remotely available can be a transfer even if the disks stay in Finland. Identify the recipient and apply the Chapter V assessment before access. |

For a qualifying transfer outside the EEA, verify a relevant adequacy decision or another lawful route. Where relying on standard contractual clauses, assess the destination and practical effectiveness of safeguards, including necessary supplementary measures. Check onward transfers too. If the required protection cannot be achieved, do not use that route. See the [EDPB transfer guide](https://www.edpb.europa.eu/sme/be-compliant/international-data-transfers_en).

## Design controls and acceptance tests

![Follow a source record through the search index and cited answer, then verify any required correction or erasure across copies and restores.](diagrams/08-data-lifecycle.svg)

Use privacy by design and risk-appropriate security (Arts. 25 and 32). Give each retained copy an owner, purpose, access policy, expiry and deletion method. There is no universal GDPR retention period for AI chats.

| Copy or feature | Default for the pilot | Evidence to collect with authorised test records |
|---|---|---|
| Originals, OCR, chunks and embeddings | Import only approved fields. Preserve source permissions and lineage. Treat derived material as personal where people remain identifiable. | Revoke a user's access during a session. Verify results, titles, citations, cached answers and queued jobs no longer expose the material. |
| Prompts, answers and feedback | Disable persistent history and raw content logging unless justified. Keep access-controlled operational metadata for the agreed period. | Check logs, traces, exports, error messages and support bundles for unexpected content. |
| Incorrect answers about people | Provide a correction route and prevent further use of disputed claims while assessed where appropriate. | Correct a test record, refresh indexes and check the old claim is not reproduced from stale summaries or caches. |
| Backups and archives | Document expiry, legal holds and restricted recovery access. Keep deleted records unavailable for ordinary use. | Restore in isolation, reapply deletions and current grants, then verify before reopening. |
| Fine-tuning and model artefacts | No training on client interactions by default. Assess provenance, identifiability and remediation options before training. | Show how to suspend or retire an affected model or adapter. Deleting a source file does not remove learned information from weights. |

Pseudonymisation is not anonymisation. Do not presume a model is anonymous because it is open-weight or produces no names in one test. Assess identification and extraction risks case by case using [EDPB Opinion 28/2024](https://www.edpb.europa.eu/documents/opinion-of-the-board-art-64/opinion-282024-on-certain-data-protection-aspects-related-to_en).

## Requests and breaches: two different clocks

- **Individual rights (Arts. 12-22):** route requests to the controller, verify identity proportionately, locate relevant copies and protect other people's rights. Address access, correction, erasure, restriction, objection and portability as applicable. Respond without undue delay and normally within **one month**. Where complexity or volume warrants up to two further months, explain the extension within the first month. Record any lawful refusal and explain complaint and judicial remedy options. [EDPB rights guide](https://www.edpb.europa.eu/sme/be-compliant/respect-individuals-rights_en).
- **Personal data breach (Arts. 33-34):** contain the incident, record when awareness began, preserve restricted evidence and assess harm. A processor informs the controller **without undue delay**, not after waiting 72 hours. The controller documents all breaches and notifies the competent authority without undue delay and, where feasible, within **72 hours of awareness**, unless risk to people's rights and freedoms is unlikely. Explain delays and supplement incomplete reports as needed. Where high risk is likely, inform affected people without undue delay unless an Article 34 exception applies. [Finnish reporting guidance](https://www.tietosuoja.fi/en/organisations/personal-data-breaches/).

**Pilot decision:** link the assessment, agreements, notices, retention schedule, rights-request rehearsal and incident contacts to the [scorecard](07-delivery-playbook-and-operations.md). If a required basis, safeguard or approval is missing, exclude that processing. If necessary, continue only with public, non-personal material and separately assessed user accounts.
