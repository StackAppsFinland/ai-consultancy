# AI Consultancy — Private AI for Finland and the EU

Help Finnish companies search their own records and build software without sending private work to a hosted model. Start with one measurable task in Finland, then adapt the service for other EU markets. This is a **planning guide**, not a tested installation, price list or compliance certification.

[Zoom into the Onyx + internal LLM map](docs/diagrams/onyx-internal-llm.svg) · [Print on A3](docs/diagrams/onyx-internal-llm.pdf) · [Browse 14 detail diagrams](docs/14-deployment-diagrams.md) · [Presentation PDF](docs/diagrams/deployment-setups.pdf)

[![Onyx connects staff to an internal language model, access-filtered company documents, approved external references and optional live business tools.](docs/diagrams/onyx-internal-llm.svg)](docs/diagrams/onyx-internal-llm.svg)

In this [example deployment](docs/15-knowledge-sources-and-connectors.md#self-hosted-onyx-with-an-internal-llm), staff ask questions in Onyx. The company's own model drafts answers from permitted evidence. External publications come in as reviewed copies; private questions never need to go to an outside model.

**For employees:** [“Did the fix reach production?”](docs/06-code-building-and-external-capabilities.md#trace-a-reported-fix-to-production) Follow a Jira issue and Confluence wiki decision to GitHub or Bitbucket, check GitHub Actions or Bitbucket Pipelines, then verify the deployment. Staff can start from a symptom without knowing which team, repository or build contains the answer.

**For customers:** [“Where is my refund, and is my subscription still active?”](docs/17-customer-support.md) The proposed **Pluribus** assistant handles both topics in one chat using specialist skills. After sign-in, the portal shows the customer's own verified account details in that conversation. Customers never access staff search.

## Start in Finland

**Can a technician ask a question in Finnish and find the right part in an English manual?** The [Finland and EU pilot guide](docs/12-finland-and-eu.md) turns this into a first client engagement, with Swedish where needed, EUR pricing, procurement routes and a checklist for the next EU country.

**On-site does not mean GDPR-compliant.** Even an offline assistant can process personal data in user accounts, questions, search indexes and logs. Use the [GDPR checklist](docs/13-gdpr-and-data-protection.md) before importing client data and again when the purpose, suppliers or access arrangements change.

## What should the assistant know and do?

Give every installation a plan for **company knowledge, external references and current business facts**. A wiki explains which part the company approves. A supplier bulletin says which revision it fits. An inventory lookup tells the technician whether the Tampere depot has it today. Each answer needs its own source and date.

- [Connect the evidence](docs/15-knowledge-sources-and-connectors.md): compare Onyx, Elasticsearch, RAGFlow and CrewAI's `RagTool`. Combine local search with controlled database and API lookups. An isolated site can use reviewed external publications without sending private questions online.
- [Create in-house agents](docs/16-in-house-agents.md): let teams define a soul (role, judgement and voice), package skills and review results. A Strands example separates the agent's instructions from its actual tool permissions.

![A Finnish parts assistant checks company guidance, outside evidence and current stock before handing an unresolved conflict to a person.](docs/diagrams/12-parts-workflow.svg)

## Why choose an on-site LLM?

**Start with what the company is allowed to disclose.** An engineer can ask about a published standard without revealing much. Asking how to apply it to an unreleased design can expose the invention, even if the engineer never uploads a drawing. The same company can reasonably use different systems for those two questions.

| Reason to run locally | What the company gains | What it must still do |
|---|---|---|
| Keep sensitive work in custody | Process source code, customer records or research without sending them to another operator. | Keep search, embeddings, logs, editor extensions, backups and support access inside the approved boundary too. |
| Meet a contractual or security restriction | Limit processing to named sites, equipment and authorized personnel. | Obtain the required approvals. Ownership of the hardware is not clearance. |
| Work through an internet or provider outage | Keep an internal service available to a plant, lab or disconnected site. | Test offline sign-in, startup, updates and recovery, and budget for spare capacity. |
| Control changes and evidence | Pin a model and its sources, validate updates before rollout and decide what to retain. | Staff patching, monitoring, access reviews, rollback and incident response. |
| Handle sustained demand | Reuse capacity for recurring workloads such as overnight document processing. | Compare [three-year costs](docs/01-sizing-and-hardware.md) per accepted task, including staff time and idle equipment. Local is not always cheaper. |

## When cloud is a better fit

For permitted material, a managed service can offer stronger models, burst capacity and operational support without buying a cluster. A well-managed cloud service may be safer than a neglected server. **An encrypted connection protects the journey; it does not decide who may process the contents.**

See [Cloud alternatives and internet safety](docs/09-cloud-alternatives-and-safety.md) for the differences between consumer chat, enterprise APIs, private cloud and accredited environments, with decisions for military, banking and R&D work.

## The first client decision

Start with a task the client can measure: answer a policy question with the right citation or propose a tested change to an approved repository. Compare with the current workflow before buying equipment.

1. [Compare paid, free and open models](docs/10-model-comparison.md) for the task. Screen for permitted use, languages, quality and offline requirements.
2. [Compare hardware and indicative prices](docs/11-hardware-and-prices.md), from a Windows desktop or Mac to multi-terabyte servers, blades and GPU systems. Test existing capacity first. Choose memory for the model and workload, not the employee count.

- **Knowledge:** search only what the employee can access. Withhold answers if permissions or evidence are missing.
- **Model:** the [Qwen on Mac trial](docs/04-model-and-inference-stack.md) is one worked example. More replicas help queues, not wrong answers.
- **Delivery:** only reviewed releases cross the staff boundary. Customer support uses a separate model, public help library and optional read-only account service.
- **Decision:** expand, narrow the use case or stop using the [pilot scorecard](docs/07-delivery-playbook-and-operations.md).

**Before the first meeting:** send the [fillable customer discovery questionnaire](docs/customer-discovery.pdf) or use its [editable version](docs/18-customer-discovery-questionnaire.md). Use the answers to [prepare a one-page recommendation](docs/07-delivery-playbook-and-operations.md#run-the-discovery-conversation) and arrange [technical follow-up](docs/08-client-intake-checklist.md) with IT. Keep completed forms and client material in the client's approved storage, not this repository.

## Local discovery demo

Run `python3 website/serve.py` from the repository root with Python 3.10+ and open [the questionnaire](http://127.0.0.1:4173). No packages, accounts or API keys are needed. Use `--port 4174` if the default port is busy.

1. Click **Load demo** for a fictional Finnish parts supplier, or answer the [24 discovery questions](docs/18-customer-discovery-questionnaire.md) yourself. Skip unknowns.
2. Open **Review & copy**. The editable brief starts with the consultant role and decision criteria from [SOUL.md](SOUL.md), followed by the answers. Review and redact before copying. Rebuilding the brief replaces manual edits.
3. Choose **Copy to clipboard** and paste into a model approved for that data. Review its suggestions against the [consultancy playbook](docs/07-delivery-playbook-and-operations.md#run-the-discovery-conversation). The website does not call a model, submit responses or save drafts.

Reloading or resetting clears the form, not your clipboard or any copies you made. Use fictional data in shared previews. The server listens on loopback and serves the blank questions, consultant instructions and static assets only; it is not a hosted client portal.

## Documentation Index

| # | Document | What It Covers |
|---|----------|----------------|
| 01 | [Hardware sizing](docs/01-sizing-and-hardware.md) | Example loads for 25–1,000 employees, a four-Mac layout, GPU alternatives and cost worksheet. |
| 02 | [Industry playbooks](docs/02-industry-playbooks.md) | First workflows, data boundaries and acceptance checks for seven sectors. |
| 03 | [Security and network design](docs/03-security-and-network-architecture.md) | Physical air gap vs restricted LAN, identity, revocation, staged updates and evidence for sign-off. |
| 04 | [Worked model pilot](docs/04-model-and-inference-stack.md) | Qwen3.6 vs Qwen3.5, artifact provenance, memory, runtime and performance tests. |
| 05 | [Company knowledge](docs/05-company-knowledge-and-rag.md) | Permission-aware search, citations, document updates and when to consider fine-tuning. |
| 06 | [Coding and external delivery](docs/06-code-building-and-external-capabilities.md) | Isolated builds, offline dependencies, release approval and a separate public assistant. |
| 07 | [Pilot and operations](docs/07-delivery-playbook-and-operations.md) | Evidence for rollout, training, monitoring, incident response and recovery. |
| 08 | [Client Discovery & Sizing Intake Checklist](docs/08-client-intake-checklist.md) | Structured client interview worksheet to capture headcount, concurrency, industry compliance, data sources, code-building needs, and infrastructure readiness. |
| 09 | [Cloud alternatives and internet safety](docs/09-cloud-alternatives-and-safety.md) | What encryption covers, provider terms, sector examples and a cloud approval checklist. |
| 10 | [Model comparison](docs/10-model-comparison.md) | Hosted, open-weight and open-source choices, licensing, strengths, weaknesses and local specialists. |
| 11 | [Hardware and prices](docs/11-hardware-and-prices.md) | Windows, Apple, Linux, blades and GPU servers; system RAM vs accelerator memory and example budgets. |
| 12 | [Finland and EU rollout](docs/12-finland-and-eu.md) | Finnish client offer, multilingual pilot, procurement and EU expansion checks. |
| 13 | [GDPR and data protection](docs/13-gdpr-and-data-protection.md) | Lawful use, consultancy duties, impact assessments, transfers, rights, deletion and incidents. |
| 14 | [Deployment diagrams](docs/14-deployment-diagrams.md) | One A3 system map, 14 detail diagrams and a presentation PDF covering infrastructure, agents, engineering and customer support. |
| 15 | [Knowledge sources and connectors](docs/15-knowledge-sources-and-connectors.md) | Wikis, databases, APIs, outside publications, search platforms and freshness rules. |
| 16 | [In-house agents](docs/16-in-house-agents.md) | Six departmental roles, a worked soul and skill, Strands integration, permissions and handoffs. |
| 17 | [Customer support chatbot](docs/17-customer-support.md) | Public answers, signed-in self-service, own-account permissions, human handoffs and resolution measures. |
| 18 | [Customer discovery questionnaire](docs/18-customer-discovery-questionnaire.md) | Plain-language pre-meeting questions on priorities, data, users, limits, budget and success. [Fillable A4 PDF](docs/customer-discovery.pdf). |
