# 16 - Build agents the company can own

Two departments can use the same local model without getting the same assistant. A technician needs a short answer, a part number and the manual page. An engineer investigating the same question needs the conflicting revisions and the reasons to escalate. Give each a distinct **soul**, a small set of **skills** and only the tools needed for the job.

![A reviewed soul and selected skills guide a local Strands agent. A separate broker checks authority before allowing a tool call.](diagrams/11-agent-design.svg)

## What an agent consists of

| Component | Who maintains it | What it controls |
|---|---|---|
| Soul | Department owner | Purpose, voice, language, values, trade-offs, questions to ask and when to defer to a person |
| Skill | Subject specialist | A repeatable method, required inputs, expected output and failure behaviour |
| Knowledge | Source owners | Versioned internal evidence, approved external references and current observations from [connectors](15-knowledge-sources-and-connectors.md) |
| Tools | Integration team | Narrow operations such as searching a wiki, checking stock or running an isolated test |
| Policy | IT and data owners | Which people, workspaces, records and actions are permitted, enforced outside the model |
| Memory | Service owner and privacy lead | What persists between turns or sessions, for whom, for how long and how to correct or erase it |

**A soul is not an access rule.** A skill teaches a procedure; it cannot grant a tool, change a user's rights or approve an action. Do not embed company secrets, credentials, changing prices or individual customer records in either.

## A starting catalogue for a Finnish client

These are example roles, not preinstalled agents or a requirement to run six models. Start with a single role and one skill, then add others only when their results can be evaluated. For customers, the [Pluribus design](17-customer-support.md) combines several support skills in a single assistant outside the staff environment.

| Agent and working style | Skills to create | Permitted evidence and tools | Explicit stop |
|---|---|---|---|
| **Aino - service desk.** Concise, answers in the user's language. | Identify revision, check compatibility, check depot stock | Service wiki, supplier bulletins, internal catalogue and inventory reads | Never authorise fitting, substitute an unverified part or place an order. |
| **Eero - R&D reviewer.** Sceptical, presents contrary evidence first. | Compare experiments, trace requirements, check external revisions | Selected project records and imported publications with citations | Do not send unpublished specifications to a search engine or claim patent clearance. |
| **Sisu - software engineer.** Small changes, test evidence before claims. | Explain a module, propose a patch, run selected tests | Scoped checkout, pinned library docs and [isolated runner](06-code-building-and-external-capabilities.md) | No production access, merge, deployment or self-approval. |
| **Kajo - finance analyst.** States units, dates and uncertainty. | Reconcile totals, compare a budget with a StatFin series | Approved reporting views, local statistical extracts and deterministic calculations | No transactions, credit decisions or inference of missing balances. |
| **Säde - policy librarian.** Separates company rules from external guidance. | Check effective dates, compare Finnish and Swedish editions | Published internal policies, local Finlex and EUR-Lex references | Escalate conflicts. Do not give binding legal advice or inspect individual HR cases. |
| **Tuuli - proposal writer.** Uses approved house style and flags assumptions. | Build a tender checklist, draft a response, list missing evidence | Current client workspace, cleared examples, approved product catalogue | No other client's files, unsupported claims or automatic sending. |

### Shared skill: trace a release

Aino and Sisu can both use a [read-only release check](06-code-building-and-external-capabilities.md#trace-a-reported-fix-to-production) without receiving identical evidence. Match a symptom to a Jira issue and Confluence wiki decision, follow the GitHub or Bitbucket pull request, then compare GitHub Actions or Bitbucket Pipelines results with deployment history. Sisu may see engineering details where authorised; Aino may see only a published release note. If evidence is missing, report what is known without disclosing hidden records.

The [external support chatbot](17-customer-support.md) is a different deployment, not a public login to Aino. It can explain the published fix, offer troubleshooting and display the signed-in customer's own case status through the portal. It cannot use the internal release-check skill.

## From an expert's method to a skill

Interview a reviewer using one ordinary case, one exception and one case where the right answer is "I don't know". Ask them to mark decisive evidence and unacceptable actions. Keep the following files in a **client-owned, versioned agent library**. The examples describe a proposed deployment, not a runtime installed by this repository.

### 1. Write the soul

`agents/aino/SOUL.md` is a team convention. The application reads its approved text into the agent's system prompt. Strands does not need to discover a file called `SOUL.md`.

```text
You are Aino, the service team's parts assistant.
Use the technician's language. Keep part numbers and revision codes unchanged.
Lead with what is known. Separate compatibility, company approval and stock.
Prefer a clarifying question to a guess. Quote the relevant section, not a whole manual.
If the supplier and internal procedure disagree, show both references to an
authorised reviewer. Do not decide that the part is safe to install.
```

### 2. Package a reusable skill

`skills/check-part/SKILL.md` uses the [Strands AgentSkills format](https://strandsagents.com/docs/user-guide/sdk/plugins/skills/). Keep the description specific enough that a model can distinguish it from a purchasing or general research skill.

```markdown
---
name: check-part
description: Compare a part with a specific equipment revision and check availability at one depot. No reservations.
---

1. Ask for missing part ID, equipment model, revision or depot.
2. Use search_evidence to find the applicable internal procedure and supplier bulletin.
3. Use part_revision to check the catalogue. Flag conflicts and expired evidence.
4. Use stock_at_depot for the selected site. State the observation time and unit.
5. Return separate fields: compatibility, company approval, availability,
   references, unresolved questions. If a lookup fails, mark only that fact unknown.
6. If a reviewer is needed, draft a handoff for the technician to inspect. Do not send it.
```

### 3. Bind tools independently of the prompt

The following is an illustrative **application policy**, not a Strands configuration file. The deployment service resolves the local model and skill versions; the tool broker enforces the policy at every call.

```json
{
  "agent": "aino",
  "release": "1.0",
  "owner": "service-operations",
  "soul": "agents/aino/SOUL.md",
  "skills": ["check-part"],
  "collections": ["service-procedures", "supplier-bulletins"],
  "readTools": ["search_evidence", "part_revision", "stock_at_depot"],
  "writeTools": [],
  "memory": "session-only",
  "maxToolCalls": 6,
  "maxSeconds": 45
}
```

Treat the limits as example pilot settings. The broker intersects the user's current permissions, tenant, workspace, agent policy and source rules. No matching grant means no access. Obtain identity from the authenticated session, never from a model-supplied argument. Validate each parameter and returned field; apply time, row and cost limits. Keep service credentials outside the model.

### 4. Assemble with Strands, or an equivalent runtime

1. Resolve an approved agent release after sign-in. Verify its manifest and load only that agent's reviewed skill directories. Do not load instructions or scripts from a wiki, a user upload or a web URL.
2. Select a tool-capable model explicitly, for example the [Strands Ollama provider](https://strandsagents.com/docs/user-guide/sdk/model-providers/ollama/) against a local endpoint. No hosted default or remote fallback. Test the actual model's tool format, Finnish answers and offline startup.
3. Supply the soul as system instructions, the `AgentSkills` plugin for on-demand methods, and separate authorised tool wrappers. The plugin exposes skill descriptions and instructions; it does not itself provide file access or script execution. Connect internal services through typed functions or approved local MCP servers.
4. Check required citations and actions outside the agent loop. If a workflow requires a specific check, enforce it in application logic rather than relying on the model to remember a skill. Stop on exhausted budgets and report unfinished work.
5. For a different agent with write access, separate **draft**, **human approval** and **execution**. Bind approval to the exact payload, destination and expiry. Recheck permissions and prevent duplicate submissions. Aino has no write tool, even if a user asks her to send a request.

## Handoffs and memory

![A technician asks about a part. The assistant checks sources, separates confirmed and unknown facts, and drafts a conflict for human review without placing an order.](diagrams/12-parts-workflow.svg)

**Illustrative response, not a live lookup:** *"En voi vahvistaa yhteensopivuutta: valmistajan tiedote ja sisäinen ohje ovat ristiriidassa. Varastosaldoa ei voitu tarkistaa."* The assistant should attach the two permitted source revisions, not invent a stock count or hide disagreement.

For a handoff to Eero, preview the question, part and revision IDs, permitted source references and reason for escalation. A person chooses whether to share it. Resolve the receiving user's permissions again and retrieve evidence under that scope. Never pass an entire transcript, credentials or one agent's authority to another. Do not reveal restricted titles in a handoff.

Keep working memory scoped to the current user, client, workspace and session by default. If long-term preferences are useful, give users a way to inspect, correct and remove them. A correction becomes company knowledge only after the source owner approves an update to a controlled record. Do not silently learn from conversations. Apply the [GDPR checklist](13-gdpr-and-data-protection.md) to memory, logs and feedback.

## Let the client maintain the library

- **Author:** a domain owner proposes a soul or skill and examples. Prefer a reusable skill over duplicating a complete agent for each department.
- **Review:** IT approves tools and data scopes separately. Test with permitted and denied users, revoked access, conflicting versions, a stale supplier feed, a failed API, a language switch and a request outside the agent's role.
- **Release:** record model, prompt, skill, connector and policy versions. Compare evidence accuracy, correct skill choice, tool outcomes, reviewer time and unauthorised actions with the [pilot scorecard](07-delivery-playbook-and-operations.md). A convincing tone is not evidence of success.
- **Operate:** let an owner disable a skill or tool without replacing the model. Roll back a failing release without restoring stale grants. Recheck approvals whenever a new source, purpose, persistent memory or write operation is introduced.
