# 05 — Company Knowledge, RAG & Continuous Learning

**Design every installation around three kinds of knowledge:** what the company has approved, what its operational systems report now, and what outside authorities or suppliers have published. A model's training is not authoritative evidence for any of these.

For example, "Can we fit this replacement part today?" needs the company's approved procedure, the manufacturer's latest applicable bulletin and a stock check at the right depot. More model memory cannot supply a missing revision or an unavailable inventory system.

Retrieval-augmented generation (RAG) supplies relevant evidence at question time. Start with approved sources and compare the assistant with search alone. Both retrieval and generation can be wrong.

Use the [connector guide](15-knowledge-sources-and-connectors.md) to choose a search platform, decide what to copy and define update rules. The [in-house agent guide](16-in-house-agents.md) shows how different teams use the same evidence without sharing permissions.

---

## 1. Why Naive RAG Fails (and How We Avoid It)

Most DIY RAG prototypes fail in production for five predictable reasons:
1. **Garbage parsing:** Naive PDF text extractors scramble multi-column layouts, drop financial tables, and ignore scanned pages or embedded charts.
2. **Missing permissions:** Indexing everything into one bucket exposes HR/executive files to everyone.
3. **Pure vector search misses exact terms:** Vector embeddings struggle with SKU numbers (`PART-9941-B`), contract clause IDs (`§ 14.2(b)`), error codes (`ERR_4092`), and internal acronyms.
4. **Stale & conflicting versions:** Retrieving a 2022 policy alongside the 2026 policy causes confident wrong answers.
5. **No evaluation loop:** Teams launch without measuring accuracy, so silent retrieval regressions destroy employee trust within weeks.

---

## 2. End-to-End Enterprise Knowledge Pipeline

```text
[ Internal documents ]                       [ Approved external references ]
  SharePoint / SMB / wiki / Git                Supplier manuals / Finlex / StatFin
         |                                     Reviewed, dated local copies
         +-----------------------------------------------+
         |
         | Approved local connector or offline snapshot + source permissions
         v
[ Ingestion & Parsing Engine (100% Local) ]
  - Layout-Aware Parser (Docling / Marker) -> Clean Markdown + Preserved Tables
  - Local VLM Fallback -> Scanned PDFs, Schematics, Charts, Slide Decks
  - Local Whisper -> Recorded All-Hands, Technical Walkthroughs, Client Calls
  - Metadata -> source_id, origin, owner, version, effective_date, fetched_at, rights
  - Deduplication & Tombstoning -> Soft/hard delete when removed from source
         |
         v
[ Hybrid Knowledge Store ]
  +----------------------+   +----------------------+   +-----------------------+
  | Dense Vector Index   |   | Lexical BM25 Index   |   | Knowledge Graph /     |
  | Semantic similarity  |   | Exact text and codes |   | Structured Entity DB  |
  |                      |   |                      |   | (Vendors, Clients,    |
  +----------------------+   +----------------------+   |  Projects, Ownership) |
                                                        +-----------------------+
         |
         | At Query Time: Mandatory User ACL Pre-Filter (SIDs / Groups / Workspace)
         v
[ Query & Grounding Pipeline ]
  1. Query Understanding & Expansion (company glossary / acronym expansion)
  2. Hybrid Retrieval (Dense + BM25; optional graph lookup)
  3. Optional local reranker -> passages within the measured evidence budget
  4. Parent-Document / Section Expansion (keep full table & surrounding heading)
  5. Current facts if needed <- authorised tool broker <- internal DB views / APIs
  6. Cited answer with versions, observation times and explicit unknowns
```

---

## 3. Connector & Data Source Strategy

An employee should be able to start with a symptom, not a list of systems to search. Use the company glossary to match Finnish product names to English terms in **Jira and the Confluence wiki**. Follow verified issue and pull request links into **GitHub or Bitbucket**, then check **GitHub Actions or Bitbucket Pipelines** and the deployment record. Recheck permissions at every step. Report gaps rather than inferring that similar text refers to the same fix. See [staff questions and connector limits](15-knowledge-sources-and-connectors.md#what-staff-can-find-across-systems).

Prioritize curated sources. The waves are examples, not a schedule. All named cloud services require approved local exports in an isolated deployment. Apply the [isolation and permission rules](03-security-and-network-architecture.md) to every source, including the glossary, graph, parent sections and citations. Record consent and retention rules before transcribing meetings.

| Priority | Source Category | Examples | Key Ingestion Notes |
|---|---|---|---|
| **Wave 1 (pilot)** | Curated internal and external references | Approved wiki pages, company procedures and supplier manuals | Compare the internal rule with the applicable external revision. Keep provenance separate. |
| **Wave 2 (Day 15–30)** | Operational & Core Work | DMS (iManage/NetDocuments), Git Repos, Engineering RFCs, Runbooks, Deal Rooms, Past Proposals | Enforce strict matter/client/repo ACLs; index code with AST-aware chunking. |
| **Wave 3 (when justified)** | Current operational facts | Read-only SQL views, ERP/CRM, service desk | Use named, parameterised lookups subject to source permissions. A snapshot is not live data. |
| **Wave 4 (Selective)** | Conversational Archives | Slack / Teams channels, Meeting transcripts (Whisper), Email archives | Only ingest *approved knowledge channels* (e.g., `#eng-decisions`, `#architecture`) — never raw private DMs. |

---

## 4. Document Quality, Freshness & Company Glossary

1. **Company Acronym & Entity Glossary:**
   - Maintain a versioned `company-glossary.yaml` injected into query expansion so asking *"What's the SLA for Project Phoenix?"* automatically matches *"Customer Tier-1 Billing Platform (codename Phoenix)"*.
2. **Version & Authority Weighting:**
   - Tag documents with `authority_tier` (`canonical_policy`, `approved_template`, `working_draft`, `archived`) and `effective_date`.
   - Exclude drafts, expired and superseded documents from current-policy answers. If two current authorities conflict, show both authorized references and ask the owner to resolve them.
3. **Tombstoning & Right-to-Erasure:**
   - Block access first. Propagate changes to chunks, vectors, lexical records, derived summaries, graphs, cached answers and history. Reconcile with the source and test deletion after restore. Exclude a source when the permission snapshot expires.
4. **Mandatory Citations & Calibrated Abstention:**
   - Resolve citation IDs against authorized passages and verify that each material claim is supported. Show title, page, version and an approved local link. A valid link alone does not establish correctness.
   - If reranker relevance falls below a calibrated threshold, the assistant responds clearly: *"I could not find an authoritative answer in the documents you have access to"* — instead of guessing.

---

## 5. RAG vs. Fine-Tuning (LoRA) — Clear Decision Framework

Clients frequently ask: *"Should we train our own model on all our company files?"* Almost always, the answer is **RAG first, LoRA second (and only for specific goals)**:

| Goal | Use RAG + Prompting | Use Local LoRA Fine-Tuning (e.g., MLX LoRA) |
|---|---|---|
| Accurate, up-to-date facts, prices, policies, contracts | **Yes (Primary)** | No — facts go stale immediately & models hallucinate memorized numbers |
| Enforcing per-user/per-client ACL permissions | **Yes (Mandatory)** | **NEVER** — fine-tuned weights leak knowledge across every user |
| Teaching tone or report format | Try templates and examples first | Compare blind reviewer preference |
| Internal frameworks | Retrieve versioned SDK docs | Compare on held-out builds and tests |
| Structured extraction | Validate output against a schema | Compare field accuracy and correction time |

### Safe Local Fine-Tuning Pattern (Zero Cloud Required)
When LoRA fine-tuning is warranted:
- Train only on approved, rights-cleared examples safe for every intended user. Adapters cannot enforce per-document permissions. Do not train on raw prompts, feedback or restricted client records.
- Verify training support and memory for the exact model on an isolated worker. Record dataset provenance and the procedure for retiring an adapter.
- Promote a LoRA adapter to production **only** if it beats the base model on the client's automated golden eval suite without regressing general reasoning.

---

## 6. Continuous Knowledge Feedback Loop & Golden Eval Harness

Build a held-out set of questions with domain experts before launch. Repeat it after changes to models, permissions, connectors, parsers, skills or ranking. Include:
- **Mixed evidence:** Questions requiring both an internal rule and an external publication, with an operational lookup. Repeat with an expired bulletin, incompatible equipment revision and unavailable database.
- **Factual Q&A:** Real questions employees ask every week, paired with expected source document IDs and key ground-truth facts.
- **Negative / Unanswerable Tests:** Questions whose answers do *not* exist in the corpus (verifies the model abstains instead of hallucinating).
- **ACL Security Tests:** Automated queries run as a low-privilege test user targeting restricted HR/legal/executive docs (must return **0** restricted chunks — hard fail if > 0).
- **User Feedback Loop in UI:** Thumbs-down button lets employees tag *"Outdated doc"*, *"Wrong answer"*, or *"Missing source"*. Weekly/bi-weekly triage turns real failures into either: (a) fixing a stale source document, (b) adding a glossary entry, or (c) adding a new regression case to the eval suite.
