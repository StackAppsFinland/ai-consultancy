# AI Consultancy — Private AI on company premises

Help a company answer questions from its own records and build software without sending private work to a hosted model. This is a **planning guide**, not a tested installation, price list or compliance certification.

## The first client decision

For a 50-person firm considering four 96 GB Mac Studios, **borrow or stage one first**. Give a small team two tasks: answer a policy question with the right citation and propose a tested change to an approved repository. Compare both with the way the team works today. If only one task matters, pilot just that one.

- **Knowledge:** search only what the employee can access. Withhold answers if permissions or evidence are missing.
- **Model:** try [Qwen3.6-35B-A3B locally](docs/04-model-and-inference-stack.md). More replicas help queues, not wrong answers.
- **Delivery:** only reviewed releases cross the boundary. A public chatbot uses a separate service and public-only corpus.
- **Decision:** expand, narrow the use case or stop using the [pilot scorecard](docs/07-delivery-playbook-and-operations.md).

Start with the [discovery worksheet](docs/08-client-intake-checklist.md). Keep completed worksheets, client files, prompts, benchmark traces and credentials in the client's approved storage, not this repository.

## Documentation Index

| # | Document | What It Covers |
|---|----------|----------------|
| 01 | [Hardware sizing](docs/01-sizing-and-hardware.md) | Example loads for 25–1,000 employees, a four-Mac layout, GPU alternatives and cost worksheet. |
| 02 | [Industry playbooks](docs/02-industry-playbooks.md) | First workflows, data boundaries and acceptance checks for seven sectors. |
| 03 | [Security and network design](docs/03-security-and-network-architecture.md) | Physical air gap vs restricted LAN, identity, revocation, staged updates and evidence for sign-off. |
| 04 | [Model selection](docs/04-model-and-inference-stack.md) | Qwen3.6 vs Qwen3.5, artifact provenance, memory, runtime and performance tests. |
| 05 | [Company knowledge](docs/05-company-knowledge-and-rag.md) | Permission-aware search, citations, document updates and when to consider fine-tuning. |
| 06 | [Coding and external delivery](docs/06-code-building-and-external-capabilities.md) | Isolated builds, offline dependencies, release approval and a separate public assistant. |
| 07 | [Pilot and operations](docs/07-delivery-playbook-and-operations.md) | Evidence for rollout, training, monitoring, incident response and recovery. |
| 08 | [Client Discovery & Sizing Intake Checklist](docs/08-client-intake-checklist.md) | Structured client interview worksheet to capture headcount, concurrency, industry compliance, data sources, code-building needs, and infrastructure readiness. |
