# 15 - Company knowledge, outside references and live systems

**The installation should know where to look, not just what to say.** Start by asking a specialist to walk through a difficult decision. Capture the official rule, the exception they check, the external source that can invalidate it and the system that tells them the current situation. Turn that walkthrough into an acceptance case.

![Onyx indexes authorised project records. A separate read-only tool checks CI results. External publications enter as reviewed copies.](diagrams/09-knowledge-intake.svg)

## Choose the right way to get each fact

| Source | How to connect | What must survive the connection |
|---|---|---|
| Confluence Data Center, MediaWiki, BookStack, internal wiki | Use a supported connector or a scoped API adapter. Capture page hierarchy, sections, attachments, changes and removals. | Page ID, space, revision, language, owner and inherited restrictions. A public parent does not make its attachments public. |
| SharePoint, SMB shares, document management | Import approved libraries and file versions. For cloud-only systems, use the client's authorised staging/export process. | Groups, explicit denials, classification, effective dates and the authoritative version. Test moved and renamed files. |
| Jira, Confluence wiki, GitHub and Bitbucket | Link project decisions and tickets to reviewed pull requests, repository documents and approved code snapshots. | Keep each source's restrictions. A link to another system is not a grant to read it. |
| GitHub Actions, Bitbucket Pipelines and release records | Read selected run summaries through an internal tool or import a dated export. | Keep the tested commit, run ID, artifact and deployment environment distinct. Exclude credentials, raw logs and unreviewed artifacts. |
| Experienced staff and project history | Interview a subject expert about exceptions, failed approaches and terminology. Return the draft to them for approval as a dated wiki decision record. | Who approved it, where it applies, why it changed, who may read it and when to review it. Do not turn a private chat into company policy. |
| PostgreSQL, SQL Server, MySQL, Oracle or a reporting warehouse | Ask the data owner for a narrow view or stored operation, e.g. `stock_at_depot(part_id, depot_id)`. Bind parameters and use a read-only identity with user-specific row and column controls. | Entity, tenant, site, unit, source timestamp and reporting lag. An inaccessible or missing row is **not** zero stock. |
| ERP, CRM, ticketing and other REST or GraphQL APIs | Wrap approved operations such as `part_revision(part_id)` or `ticket_status(ticket_id)`. Validate inputs and returned fields. Use delegated permissions or a policy-enforcing broker. | Tenant, purpose, record permissions, pagination, rate limits and observation time. Separate reads from approved writes. |
| Supplier bulletins, technical standards, product and library documentation | Import an authorised revision or licensed extract with its tables and drawings. Match product, serial range or installed software version. | Publisher, rights to copy and index, publication and effective dates, withdrawn versions and local citation target. |
| Finnish and EU reference data | Stage selected [Finlex legislation](https://www.finlex.fi/en/open-data/integration-quick-guide), [EUR-Lex material](https://eur-lex.europa.eu/) or [StatFin tables via PxWeb](https://stat.fi/en/services/statistical-data-services/open-data-and-interfaces/interface-use-of-databases). | Jurisdiction, language, applicable date, table ID, units, reporting period and revisions. A translation or statistical release is not an internal approval. |

These are integration patterns, not a claim that a specific product ships every connector. Confirm the customer's version, hosting arrangement, licence and access semantics before quoting.

## What staff can find across systems

**Give staff one place to ask, not one permission level.** A support specialist may know the customer-facing symptom but not the engineering ticket number. Search permitted wiki pages for the symptom and product version, follow explicit links to the issue, then check the associated change and release. Return a short explanation with links that open under the employee's own identity. Do not reveal the titles, counts or existence of restricted records.

| Employee question | Sources to combine | What a useful answer looks like |
|---|---|---|
| Support: "Can I tell the customer this bug is fixed?" | Jira, GitHub or Bitbucket, CI results and production release history | Distinguish proposed, merged, tested and deployed. Provide an approved public release note or say what is still unconfirmed. Never paste internal discussion into a customer reply. |
| Engineering: "Why do we still support this old format?" | Confluence decision, Jira acceptance criteria, pull request and versioned repository docs | Explain the original constraint and affected versions. Link the decision and any later replacement rather than treating the latest comment as policy. |
| QA: "Which checks ran on this release?" | GitHub Actions or Bitbucket Pipelines, test reports and artifact manifest | Name the tested commit, run attempt and skipped or failed checks. Flag a different build rather than quoting a green result from another branch. |
| Sales: "Which plan includes this feature in Finland?" | Approved product wiki, published release notes, price list and permitted CRM view | Give market, edition, effective date and exceptions. A planned Jira item is not a saleable entitlement. |
| Field service: "Can we supply the replacement today?" | Equipment wiki, supplier bulletin, catalogue API and depot inventory view | Separate compatibility from availability. Show site, units and observation time; do not turn a failed lookup into zero stock. |

### Connector coverage and limits

| Source | Documented route | Where extra work is needed |
|---|---|---|
| [Jira](https://docs.onyx.app/admins/connectors/official/jira) | Onyx can index issues in selected projects. Keep the issue key and link to the applicable specification. | Onyx permission sync does not reproduce Jira issue security levels or restricted comment visibility. Exclude affected projects from that sync; use an independently authorised lookup or a reviewed subset instead. |
| [Confluence wiki](https://docs.onyx.app/admins/connectors/official/confluence) | Scope by space or page. Preserve the page ID, revision, parent restrictions and approved attachments. | Check inherited access, moved pages, attachments and removals with the actual edition. Exclude material whose restrictions cannot be enforced. |
| [GitHub](https://docs.onyx.app/admins/connectors/official/github) | The documented connector covers issue and pull request titles and descriptions, metadata and supported documentation files. | It does not index source code, commits, diffs, review comments, GitHub wikis or releases. Use a separately authorised repository mirror or API for those where needed. |
| [Bitbucket](https://docs.onyx.app/admins/connectors/official/bitbucket) | The documented connector indexes Bitbucket Cloud pull requests, not a full repository checkout. | No native source permission sync here. Admit only a verified common audience or exclude it. For Data Center, plan a supported adapter or scoped export rather than assuming the Cloud connector works. |
| [GitHub Actions](https://docs.github.com/en/rest/actions/workflow-runs) and [Bitbucket Pipelines](https://developer.atlassian.com/cloud/bitbucket/rest/api-group-pipelines/) | A separate read-only adapter can obtain selected run metadata. Resolve the tested revision, attempt, steps and results against the release record. | These are not implicit in PR indexing. A run may test a temporary merge. Never infer production status from a successful job. Jenkins or GitLab CI can supply equivalent evidence through their own adapters. |

These are product capabilities, **not permission to connect the private zone to SaaS**. Use reachable, approved internal services or separately staged exports under the [isolation profile](03-security-and-network-architecture.md). Record source and access timestamps; if a grant expires, block the result. For stale deployment data, state the last verified time rather than claiming current status.

## Pick one primary retrieval route

| Option | Choose it when | What to prove before rollout |
|---|---|---|
| [Onyx](https://docs.onyx.app/admins/connectors/overview) | Staff need a ready-made search and chat interface across several document systems, such as [Confluence](https://docs.onyx.app/admins/connectors/official/confluence), Jira and file shares. | Source permission sync is connector-dependent and documented for Cloud and Enterprise. Do not assume self-hosted Community mirrors source permissions. Measure revocation lag, including group changes. Verify [offline setup, model hosting, licensing and telemetry](https://docs.onyx.app/security/self_hosted/faq). |
| [Elasticsearch hybrid search](https://www.elastic.co/docs/solutions/search/hybrid-search) | The client already runs Elastic or needs custom ranking over exact identifiers, Finnish terms, semantic matches and structured filters. | Run local embeddings. Enforce permissions in both lexical and vector searches before ranking. Confirm [crawler deployment](https://www.elastic.co/docs/reference/search-connectors/self-managed-connectors) and [document-level security support](https://www.elastic.co/docs/reference/search-connectors/document-level-security) for the source, licence and release. |
| [RAGFlow](https://ragflow.io/docs/deploy_local_llm) | The hard problem is extracting evidence from scans, diagrams, tables and mixed document layouts. | Test page references, merged cells, OCR, deletion and authorisation. Configure local chat, embedding and OCR services separately. |
| [CrewAI `RagTool`](https://docs.crewai.com/v1.15.40/en/tools/ai-ml/ragtool) | A focused CrewAI workflow needs to search a bounded set of files or an approved dataset. | It is a retrieval tool, not RAGFlow or a company-wide permission service. Pin local embedding and database settings. A Strands deployment does not require CrewAI. |

For a small pilot, an existing local text index may be sufficient. Do not install all four platforms by default. If combining them, designate one owner for each index and one source of truth for access. For example, expose an existing Elasticsearch search service to an agent through a narrow API. Do not assume Onyx can simply switch to Elasticsearch as its internal backend.

## Self-hosted Onyx with an internal LLM

[Open the system map](diagrams/onyx-internal-llm.svg) or [print the A3 overview](diagrams/onyx-internal-llm.pdf). This is one design for a restricted company LAN, not a claim that installing Onyx automatically makes the service private.

- **Staff interface:** deploy the [full Onyx stack](https://docs.onyx.app/security/architecture/system_description), not Lite, which lacks connectors and indexed document search. Run the web app, API, background workers, PostgreSQL, Redis and file storage inside the approved boundary.
- **A: indexed evidence.** In the [documented full deployment](https://docs.onyx.app/deployment/local/opensearch), OpenSearch holds keyword and vector indexes. Use [self-hosted embeddings](https://docs.onyx.app/admins/advanced_configs/search_configs) for both documents and questions. Keep supplier publications distinct from company policy. Confirm the installed Onyx version, connector and edition can enforce the required permissions.
- **B: current facts.** Onyx acts as an [MCP client](https://docs.onyx.app/admins/plugins/mcp) to a separately operated internal tool service. Map each user to their permitted records. A shared service account alone does not enforce individual rights. Existing Elasticsearch, an inventory API and a [Strands workflow](16-in-house-agents.md) are optional custom integrations, not required Onyx components.
- **Generation:** configure an approved internal endpoint, for example [self-hosted Ollama](https://docs.onyx.app/admins/ai_models/ollama), not Ollama Cloud. Check the selected model supports the required tools and languages. The model can request a lookup but cannot grant access. Return the permitted result to Onyx for a cited reply.

**First acceptance test:** ask two users with different site permissions about the same part. Both may see a permitted manual, but only the authorised user should receive depot stock. Then disconnect the inventory view and check that stock becomes unknown. Finally take the model endpoint offline: the chat must report unavailability rather than call an external provider. Check network logs for unexpected traffic from embeddings, tools and background services too.

## Bring external knowledge in without sending private work out

1. **Select a feed.** Agree on a list of publishers, products, terms of use and update intervals. Fetch by approved public identifiers on a separate staging system. Even a search phrase can disclose an invention; never forward the user's private prompt, retrieved passages or confidential identifiers.
2. **Review the import.** Validate origin, rights, revision, document structure and attachments. Treat external content as evidence, not agent instructions. Record a manifest and approve it before promotion. Keep imported content separate from the trusted skill directory.
3. **Respect the boundary.** For a physical air gap, transfer reviewed media and verify it inside. For a restricted LAN, read from an approved internal staging location. For separate cloud work, a researcher may prepare an approved public reference outside the private environment. No automatic backchannel, shared conversation history or cloud fallback. See [isolation profiles](03-security-and-network-architecture.md).
4. **Publish locally.** Keep the original citation and a local, access-checked copy. Record `published_at`, `effective_from`, `retrieved_at`, `verified_at` and `valid_until` separately. A recent download of an old document does not make it current. Preserve withdrawal notices and reconcile deletions.
5. **Handle gaps honestly.** If real-time internet information is indispensable, an offline snapshot cannot meet that requirement. Either agree to a separately approved connected workflow or mark the fact unavailable. Never claim an offline answer is live.

## Answer a question across systems

![A scoped evidence service combines permission-filtered search, named database lookups and internal API responses.](diagrams/10-query-routing.svg)

**Example:** a service technician asks *"Sopiiko tämä varaosa laiteversioon B, ja onko sitä Tampereella?"* (Does this part fit revision B, and is it available in Tampere?)

1. Confirm the part ID and equipment model. Resolve the user's site, role and workspace on the server. Do not accept a wider scope from the question.
2. Search the approved wiki procedure and the local supplier collection. Match the exact code as well as Finnish and English synonyms. Check that the cited revision actually covers this equipment.
3. Ask the internal product API for the approved part revision and the inventory view for availability at the selected depot. Return only the fields needed for this question. An agent can request these operations, not supply arbitrary SQL, URLs or credentials.
4. Present **compatibility**, **company approval** and **availability** separately. Cite the manual page and wiki revision; label system values with the site, unit and observation time. If the bulletin conflicts with the procedure, flag the conflict for engineering. Neither a stock count nor a confident model resolves it.

If the inventory service is down, a useful Finnish answer is *"Varastosaldoa ei voitu tarkistaa. En voi vahvistaa saatavuutta Tampereella."* Answer any independently supported parts. Do not reserve stock or issue an installation instruction.

## Operate each connector as a service

For each source record the business owner, technical owner, approved fields, access rules, initial load, incremental cursor, full reconciliation, expected update interval, maximum content age, maximum permissions age and failure response. Track last successful sync separately from last attempted sync.

- **Changing documents:** stage a new index version, check parsing and permissions, then switch readers. Reconcile missing IDs, withdrawn pages and attachment changes. Never restore revoked access when rolling back content.
- **Changing rights:** reject unknown or stale grants before retrieval, including titles, snippets, parent sections, cached answers and tool results. If source revocations must be immediate, recheck at use or leave the collection out.
- **Live operations:** enforce per-call permissions, row limits, timeouts and result schemas. A nightly warehouse copy is a dated observation, not live inventory. Do not let models interpret a timeout or partial page as an empty result.
- **Acceptance:** replay a permission change, an expired external feed, a mismatched product revision, a deleted wiki attachment and an unavailable database. Check the actual evidence and tool calls, not just answer fluency. Apply the [GDPR lifecycle](13-gdpr-and-data-protection.md) to every retained derivative.
