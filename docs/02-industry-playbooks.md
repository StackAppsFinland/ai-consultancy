# 02 — Choose the pilot by industry

Start with one costly, frequent task that a named reviewer can judge. Establish a baseline for time, mistakes and rework. A sector is not an isolation tier: the source owner, contract and applicable rules determine [which connections are permitted](03-security-and-network-architecture.md). Choose hardware after measuring the workload.

| Client | First deliverable and approved sources | What changes the design | Acceptance check |
|---|---|---|---|
| Law firm | Clause comparison from a matter folder and approved playbook | Select one matter per session. Enforce ethical walls across search, history and exports. Preserve page and clause IDs. | Lawyer verifies the quoted exception, page and version. A user on another matter sees neither text nor title. |
| Healthcare or biotech | Find an approved procedure in a quality-management export | Start with non-patient SOPs. Preserve effective dates, signed revisions and OCR confidence. Exclude patient notes and clinical decisions from this pilot. | Quality lead confirms the current revision is used and the assistant abstains when only a withdrawn procedure exists. |
| Finance or accounting | Reconcile a table from an approved workbook with a report | Limit by deal team. Preserve cells, dates, scales and currencies. Use controlled calculations, not generated arithmetic. | Analyst checks totals against an independent calculation and verifies any mismatched units are flagged. |
| Software business | Propose a small migration with tests from one Git repository and pinned library docs | Separate interactive completions from long build loops. Keep local packages, disposable runners and a human merge gate. | Engineer checks the diff, independent tests and review time against a manual change. No automatic publishing. |
| Manufacturing or construction | Find the right spare part using equipment manuals, model IDs and an approved bill of materials | Prefer exact identifier search and revision-aware drawings. Use exports only; no control path to machinery. | Technician confirms the right hardware revision and sees a request for clarification if the serial range is ambiguous. |
| Government or critical infrastructure | Compare requirements in an authorized procurement pack | Confirm permitted classifications, equipment, personnel, update channels and support arrangements before loading data. | Authorizing owner verifies the evidence trail and offline recovery. If approval is missing, limit work to public documents. |
| Agency or consultancy | Draft a scope of work from one client's brief and reusable firm templates | Separate workspaces and indexes where required. Only explicitly cleared material enters the shared library. | Account lead reviews the deliverable and checks that another client's examples, metadata and attachments are absent. |

## Two 100-person businesses, different purchases

- **Accounting practice:** month-end scans arrive together. Time OCR and spreadsheet extraction separately from chat. If overnight batch processing meets the deadline, spend the next euro on better source validation rather than another chat replica.
- **Software firm:** developers submit repeated long prompts during working hours. Measure completed changes per hour, time to first visible output and runner wait. A slow test suite may need build workers rather than a larger model. Compare batched GPU inference only when generation is the bottleneck.

## Decisions to settle before importing private data

- Document permitted purpose, jurisdiction, retention, export restrictions and who may see source files, prompts, logs, backups and support bundles. Get the responsible owner's decision, not a model's interpretation of a regulation.
- On-site processing does not automatically remove contractual obligations. In US healthcare, for example, a consultancy handling protected health information may need a [business associate agreement](https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html). Do not assume a universal prompt-retention period or that automated redaction makes data anonymous.
- Have the client determine eligibility for controlled technical data, including support personnel. An air gap or group name alone is not authorization. Keep consequential medical, financial, legal and safety decisions with qualified people.
