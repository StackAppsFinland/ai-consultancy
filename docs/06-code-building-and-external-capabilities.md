# 06 — Build privately, release deliberately

A private assistant can help create software for external customers without becoming a public endpoint. Decide which of three services the client needs. Each requires a different approval.

| Need | Example | What crosses the boundary? |
|---|---|---|
| Internal development | Operations dashboard, report generator, migration or test suite | Nothing. Code and builds stay internal. |
| External deliverable | Customer website, SDK, mobile app, proposal or documentation | Only an approved artifact for a named recipient, if policy permits. |
| Public AI service | Product support assistant | A separate deployment receives a reviewed public knowledge pack. Public users never query the private model. |

## First pilot: add a CSV export to an internal dashboard

1. **Specify the task.** An engineer selects a repository, branch and written acceptance criteria. Use test records and define exactly which fields may be exported. The feature must honor existing row permissions. No production database access.
2. **Prepare a workspace.** A trusted broker provides a disposable checkout, approved local documentation and locked dependencies. Grant only that project's access, even if the developer can read others. No personal home directory, cloud account, host container socket or release credentials.
3. **Propose a change.** Point an approved editor or CLI at the [local gateway](04-model-and-inference-stack.md). Verify completions, embeddings, indexing, error reports and updates work within the chosen boundary. Disable external providers and automatic fallback. Keep chat and long coding jobs in separate queues.
4. **Build and test.** Use an ephemeral, resource-limited runner with no internet access. Prefer a dedicated VM for untrusted builds. Separate the model from the execution service; permit only defined actions. Cap elapsed time, iterations, tokens and output size. Enforce networking outside the job, not by prompt or container network name.
5. **Review.** Run independent checks for correct columns, restricted rows, empty input and expected formats, plus existing tests. Report what actually ran, failures and skipped checks. A reviewer inspects the diff and approves any branch publication or merge. No model approval, self-merge or deployment.
6. **Measure.** Compare elapsed time including review and fixes with a similar manual task. Distinguish model wait, dependency gaps and slow test runners. Remove the disposable workspace under the retention policy.

## What makes offline development practical?

Mirror the smallest set needed for the chosen repository: direct and transitive packages, native build tools, container base images, test browsers and documentation for pinned versions. Examples include an npm registry, a Python wheel store and an OCI image registry. A proxy with an empty cache is not an offline mirror.

Stage new artifacts through the [approved import process](03-security-and-network-architecture.md). Record versions, hashes, provenance, license decisions and the date of advisory data. Rehearse a clean build with empty local caches and no internet. Report missing dependencies for review rather than opening a temporary external route. Identify signing, notarization, app-store and cloud integration steps that must happen outside the private build.

## Tools beyond coding

Use the [in-house agent playbook](16-in-house-agents.md) to build role-specific assistants for service, research, finance and other teams. Define what each can read from the [company and external knowledge sources](15-knowledge-sources-and-connectors.md) before choosing tools.

A local tool broker, optionally using Model Context Protocol (MCP), can expose scoped document search, read-only reporting views, ticket drafts and document templates. Authorize each operation for the current user and workspace. Limit rows and runtime. Require a person to approve the actual payload and destination before a write. Do not give the model a general-purpose production shell.

## Releasing an external deliverable

![The private build passes through an isolated test runner, export checks and a release owner. Only the approved bundle reaches the separate delivery system.](diagrams/07-external-release.svg)

- Start from an allowlist of files, not a copy of the working directory. Exclude internal history, hidden material, prompts, logs, customer data, source maps and document metadata unless explicitly cleared. Check rendered output as well as source and packaged contents.
- Run local secret and confidential-data checks, inventory dependencies in a software bill of materials, and review licenses, notices and test results. Automated checks can miss proprietary information. Require a named release owner to review content and rights.
- Bind approval to the exact artifact digest, destination, reviewer and date. Recheck the digest at receipt; changes require fresh approval. Keep external publishing credentials in the delivery system. No direct push from a private runner. For a physical air gap, prohibit release unless an offline transfer is specifically authorized.
- Record what shipped, who can withdraw it and how recipients will be notified. Withdrawal cannot guarantee that earlier copies disappear.

## If the product itself needs AI

Use separate compute, identity, keys, logs, indexes and storage in the delivery zone. Publish only reviewed public sources. Do not reuse private adapters, caches, chats, internal tools or a route to the corporate network. Apply separate limits, moderation, monitoring and a shutdown procedure. Customer-specific account information requires its own authenticated design and approval; it is outside this public-document pilot.
