# 03 — Define what “offline” means

Choose the boundary before promising a connector, remote support or a delivery date. Document every permitted flow, including identity, name resolution, time, backups, monitoring, downloads and human transfers. A VLAN is not a physical air gap.

If external inference is under consideration, [assess the cloud service separately](09-cloud-alternatives-and-safety.md). None of these profiles grants permission to send private prompts to a hosted model.

| Profile | Who connects? | Data and maintenance |
|---|---|---|
| **A · Physical air gap** | Dedicated terminals, identity, administration and support inside a physically separate network. No routed corporate LAN, VPN, live SaaS, dual-homed hosts or wireless bridge. | Local sources or approved offline imports. Use reviewed media and a transfer register. No exports by default. |
| **B · Restricted corporate LAN** | Managed corporate devices, including approved VPN users, reach only the gateway. Private services have no internet route; allow only named internal dependencies. | Read-only internal sources, local identity validation and staged updates. A cloud-connected workstation is outside the server boundary. Assess it separately. |
| **C · Separate delivery zone** | Keep the private boundary from A or B. Add an independent destination for reviewed releases, not an internet proxy for the private servers. | Use [the export process](06-code-building-and-external-capabilities.md) only when explicitly permitted. For A, any approved transfer is offline. No live connection back to the vault. |

**Example:** a client wants an air gap and live SharePoint Online answers. Offer a time-stamped, approved offline snapshot with an access manifest, or change the requirement. Never label a live cloud connector air-gapped. For B, a separate corporate staging service may prepare approved snapshots. If a cloud identity provider or vendor service is indispensable, document the dependency and outage behavior; do not claim disconnected operation.

Compare the [physical air gap](diagrams/05-air-gap.svg), [restricted LAN](diagrams/02-shared-lan.svg) and [separate delivery zone](diagrams/07-external-release.svg). The dashed transfer in the air-gap diagram is hand-carried media, not a network route.

## Reference layout for B

```text
Managed browser or IDE -> HTTPS gateway (identity, policy, quota)
                             |-> search service -> local indexes and source ACLs
                             |-> inference pool (no user-facing model ports)
                             `-> tool broker -> isolated job runners
Read-only internal sources -> ingestion workers -> reviewed local index
Local management network -> administration, monitoring and backup
```

Use separate service identities and authenticated encrypted connections. Limit flows between segments as well as to external networks. Apply default-deny policy to IPv4 and IPv6, proxies, DNS forwarding, management interfaces and secondary network adapters. No model server needs general access to user machines, operational equipment or production databases.

## Permissions are enforced outside the model

1. Resolve the authenticated identity and selected workspace on the server. A workspace can narrow, never expand, source rights. Apply explicit denies, inherited rules and current group membership. If the source policy cannot be represented faithfully, exclude it or require authoritative checks.
2. Apply authorization before lexical, vector and graph retrieval, expansion, reranking, citations and tool calls. No unauthorized title, count or snippet should reach the user or model. Never substitute the ingestion account's permissions.
3. Set an owner and maximum age for identity and source grants. Revalidate sensitive grants at use; block access when rights are unknown, expired or inconsistent. Offline snapshots need an explicit expiry and local emergency revocation. If the required revocation time cannot be met, exclude the source.
4. Recheck access before serving cached answers, conversation history, downloads and queued work. Invalidate affected sessions, derived data and caches on revocation. Keep private scopes separate. A file already exported cannot be recalled by updating an index.
5. Treat retrieved text, code and tool results as data, not authority. Limit tools to the current user's scope. Require approval bound to the exact action and destination for writes. Disable remote image loads, external link previews, hosted fallback and unapproved IDE telemetry.

## Customer access is not staff access

Keep the [support chatbot](17-customer-support.md) in the separate delivery zone. Public help comes from reviewed articles, not a filtered view of the staff index. Customers cannot query internal Onyx, Jira, Confluence, GitHub, Bitbucket or pipeline records. Customer sign-in does not change that boundary.

For account questions, use a separately authorised customer portal API. Verify the customer, tenant, record ownership and allowed fields on every read. Display the result outside the language model and clear it at sign-out. A public service must not open a path into an isolated site; if the only source is inside that site, omit live account access.

## Installation and updates

- Lock the rack and inventory ports, radios, service accounts and recovery media. Use disk encryption, client-held recovery material, supported OS protections, a restricted management path and supervised services. On Macs, plan FileVault unlock and verify recovery after a cold restart.
- Demonstrate activation, patching, local sign-in, certificate renewal and restore under the chosen boundary. Some management and update services require external connectivity. If the approved lifecycle cannot work offline, choose another supported platform or renegotiate the boundary before purchase.
- Stage patches, models, dependencies, documentation and indexes outside the private environment. Review provenance, license, templates and loader code; verify the signed manifest against a trusted key. A checksum alone does not establish origin. Test installation and rollback before use. Keep private servers disconnected during maintenance.
- Log minimal request IDs, pseudonymous actor and workspace IDs, policy decisions, model versions, approvals and timing locally. Restrict log access and retention. Omit raw prompts, model reasoning, outputs, secrets and tool arguments by default. Protect source identifiers as sensitive metadata.

## Evidence for sign-off

Have client IT review the physical inventory, routing and allowed flows. During cold start, normal use, indexing, an outage, update and restore, examine endpoint and boundary logs for unexpected destinations. Include browser, editor, DNS, management and backup paths. Record blocked attempts separately from allowed flows. For A, inspect physical separation and media handling as well.

Test authorized and denied users, revoked membership with an open session, stale snapshots and an unavailable identity service. Use approved test records. Require no unauthorized disclosure or unapproved outward flow in the observed cases. Missing evidence is **not tested**, not a pass. Record dates, scope, exclusions, reviewer and remediation in the [pilot decision](07-delivery-playbook-and-operations.md). This is evidence for the tested configuration, not proof against all future leaks.
