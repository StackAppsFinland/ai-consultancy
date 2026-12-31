# 09 - Cloud alternatives and internet safety

**Can a company safely use an LLM over the internet?** Often yes for approved work. The harder question is whether the company may disclose this particular information to this particular service. Decide per workflow, not just by sector or provider name.

For personal data, apply the [GDPR checklist](13-gdpr-and-data-protection.md) to both options. For example, support by a separate organisation outside the EEA can require a transfer assessment even if the server is in Finland.

## What happens to a prompt?

Consider a bank employee asking, "Why was this transfer held?" The typed question contains no customer details. The assistant may attach the transaction history, account identifiers and an internal investigation note before sending the request. Assess the **complete request**, its answer and every system that receives a copy.

| Stage | What protects the data | What remains to check |
|---|---|---|
| On the device | Managed applications, individual sign-in and limited access to files and records | What does the browser, IDE, connector or assistant add automatically? Where does it save history? |
| In transit | Correctly validated [HTTPS/TLS](https://www.rfc-editor.org/info/rfc8446/) protects content against reading and alteration between the connection endpoints. | Where does TLS terminate? A corporate inspection proxy or service gateway may also see the content. A private connection changes the route, not who operates the destination. |
| During inference | Access controls, isolation between customers and restrictions on service operators | A conventional hosted service processes readable input. This does not mean a person routinely reads it. Check who can obtain access for support, review or incident handling. |
| After the answer | Retention settings, encryption at rest, deletion procedures and audit controls | Are prompts, files, search indexes, outputs, backups or monitoring records retained? Which separate services received them? |

Encryption at rest, including customer-managed storage keys, does not by itself prevent processing in memory. If a provider offers confidential computing, ask for evidence of which components run in the protected environment and where data first becomes readable. Check gateways, retrieval, tools and logs separately.

## Cloud alternatives

These options address different risks, not successive levels of clearance. A private network endpoint can also be used with a managed service.

| Option | When to consider it | Limit or condition |
|---|---|---|
| Consumer chatbot or personal account | Public material, if company policy permits | The employer may lack account administration, contractual controls and deletion evidence. Do not use for company secrets or protected records. |
| Enterprise chat or contracted model API | Approved business tasks, rapid pilots or variable demand | Verify the exact plan, tenant, model, endpoints and enabled features. Enterprise chat terms do not automatically cover API calls, plugins or third-party editors. |
| Managed inference through a private endpoint | A company wants restricted network access without operating the model | The provider still operates inference. Check public access settings, other endpoints, storage and support paths. |
| Company-operated model on rented cloud GPUs | The company wants to choose the weights, runtime and logging policy without owning servers | The company manages its software and access. The cloud operator still supplies infrastructure. Review administrators, disk snapshots, management services and jurisdiction. |
| Sovereign, government or classified cloud | A specific restricted workload has an eligible service | Check written authorization for the exact classification, service, features, users and connection. A region, label or general certification is not enough. |

### Two provider terms worth checking

- **No training is not no retention.** [OpenAI's API data controls](https://developers.openai.com/api/docs/guides/your-data) distinguish training use, abuse-monitoring logs and application state. The documented default for abuse-monitoring logs is up to 30 days, with exceptions. Zero Data Retention requires approval and has feature-specific limits. Check the endpoint table before enabling file storage or tools.
- **Storage location is not processing location.** [Microsoft's Foundry data guidance](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy) distinguishes standard, Global and DataZone deployments for models sold by Azure. A Global deployment can process prompts outside the geography where stored data resides. An EU data zone is not a Finland-only guarantee.

These are examples, not endorsements. Save the applicable contract, configuration and dated service documentation with the decision. Recheck them when a feature, model, subprocessor or deployment changes.

## Decisions for sensitive work

### Military and defence contractors

Summarizing a published tender may be suitable for an approved commercial service. Adding non-public readiness figures, design constraints or a classified annex changes the decision. Even combining public facts with a specific unit, date and question can reveal sensitive intent.

For classified material, use **only the system and communications path authorized for that classification and purpose**. Without that approval, do not process it with an LLM, including one on a company-owned Mac. In Finland, consult [Traficom on assessment and accreditation](https://www.kyberturvallisuuskeskus.fi/en/our-services/assessment-accreditation-and-guidance) for the applicable process, including international classified information. [PiTuKri v1.1 (PDF)](https://www.kyberturvallisuuskeskus.fi/files/media/file/PiTuKri_v1_1_english.pdf) is an assessment aid, not permission to upload data.

### Banks and financial institutions

Drafting an explanation of published fees is different from investigating a customer's transactions. For the latter, first ask whether the task can use a policy excerpt without any customer record. If records are necessary, require a bank-approved environment, narrowly scoped access, an audit trail and a fallback when the service is unavailable. Keep consequential decisions with authorized staff.

For an EU bank, assess the service under [DORA, Articles 28-30](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng). Identify whether it supports a critical or important function. Review processing locations, subcontractors, concentration risk, incident assistance and data return. For critical or important functions, address additional contractual requirements including audit rights and tested exit plans. DORA is not a blanket cloud ban.

### R&D, source code and intellectual property

A materials team can use an approved cloud service to summarize published literature. Keep the unpublished formula, failed experiments and proposed manufacturing tolerances in the authorized research environment. Removing the project name does not remove the invention. The same applies to proprietary algorithms in code snippets and automatic IDE context.

Before sharing, check partner NDAs, patent strategy, permitted uses, rights to inputs and outputs, and access by subprocessors. Document the steps taken to preserve secrecy: reasonable protective measures are part of the [EU trade secret definition, Article 2](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016L0943). If only public material may leave, do not ask a cloud service to redact the original.

### Other highly protected records

Patient notes, privileged legal advice and HR investigations need a purpose-specific review even when processed locally. For EU personal data, assess lawful basis, minimization, processor terms, any required impact assessment and international transfers under the [GDPR](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679). Replacing a name with a reference number does not necessarily anonymize a record.

## Record the decision before a pilot

![Two separate workspaces keep restricted data local and allow only approved public questions to reach the hosted service.](diagrams/06-local-and-cloud.svg)

1. **Data owner:** list permitted inputs, automatic context, outputs and prohibited data. Include the sensitivity of the question itself.
2. **Security and procurement:** document the service, processing and support locations, personnel, subcontractors, training terms, retention by feature, deletion evidence and incident obligations.
3. **IT:** use non-sensitive examples to verify what the client sends, who can access history, how access is revoked and what happens during an outage. Provider-side handling also needs contractual or independent evidence; a network trace cannot prove deletion.
4. **Approver:** record the permitted use, residual risks, review date and stop conditions in the [client worksheet](08-client-intake-checklist.md). If a mandatory condition cannot be verified, keep that data out of the service.

For a mixed deployment, give users separate workspaces for approved cloud tasks and restricted local work. Do not connect a private index to a public assistant or automatically retry a failed local request in the cloud. Keep the [on-site isolation profiles](03-security-and-network-architecture.md) intact. If neither environment is authorized, retain the existing non-AI workflow.
