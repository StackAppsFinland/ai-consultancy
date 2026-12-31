# 17 - Pluribus: one support assistant across departments

**One conversation can cover product guidance, returns, delivery and billing without giving the chatbot unrestricted access.** A customer should not have to know which department owns each part of a question. The service can explain policy in the customer's language, show verified account facts after sign-in and offer a person when judgement or an exception is needed.

![The same website chat provides public answers through a dedicated support LLM and private status cards through a separately authorised customer portal.](diagrams/14-customer-support.svg)

## One assistant or a team of agents?

**Start with one assistant and several skills.** Pluribus is a working name for this design, not a required product. The customer sees one conversation, one voice and one route to a person. The client can assign different people to maintain billing rules, product guides and delivery procedures without running a model or agent for each department.

| Design | Use it when | Example |
|---|---|---|
| One assistant with reviewed skills | Topics share an audience and need the same conversational context. | A return, refund and subscription question in one conversation. |
| One assistant with a dedicated service | The answer depends on precise calculations, current facts or individual permissions. | The account service checks ownership and shows the refund status. A second LLM is unnecessary. |
| One assistant with a specialist agent behind it | A complex task needs its own reasoning process, tools or evaluation, and trials show a material improvement over a skill. | A product diagnostic specialist compares several public manuals for a specific hardware revision. It receives only the relevant product details. |
| Separate service or human specialist | The audience, legal obligations or authority differ, or the customer requests a person. | A disputed charge needs a billing reviewer. A staff-only engineering investigation stays in private Onyx. |

**How Pluribus works:** identify every question in the message, select the relevant skills and track which parts are still unresolved. Use public sources for explanations and portal controls for account facts. Present one organised response, not several independent answers. If sources conflict, explain the conflict instead of voting between agents. Never widen access because a question spans departments.

The support team owns the shared voice and escalation rules. Each department owns its skill, approved articles and review date. Before adding another agent, compare it against the single-assistant baseline on the same difficult cases. Keep it only if correct resolution improves enough to justify extra latency, cost and operational work without weakening privacy.

## A conversation that would otherwise need several teams

*“Palautin tuotteen viime viikolla. Missä hyvitykseni on, ja jatkuuko tilaukseni?”* (I returned the product last week. Where is my refund, and does my subscription continue?)

1. **Understand both questions.** Ask about the product or market only if needed. Use the published Finnish returns and subscription terms, cite the relevant sections and distinguish a product return from a subscription cancellation. Do not invent a processing deadline.
2. **Offer sign-in for personal details.** Use the customer's normal portal, not a request for a password, verification code, email address or card number in chat. If the customer stays anonymous, continue with public help.
3. **Show verified facts alongside the explanation.** The portal can present two private cards: the selected return's status and last update, and the customer's subscription state and renewal date. Do not infer either from the other. The portal can attach a relevant next step to each status using approved rules, without sending the record back to the model. If a service is unavailable, say which status could not be checked.
4. **Give a useful next step.** Offer a link to the relevant account page or a human billing specialist. If the customer wants a handoff, show a short summary for review first. Send only the approved details through the customer support channel. Never claim a refund was issued or a subscription cancelled by this read-only assistant.

## Two data paths, one conversation

| Capability | Visitor | Signed-in customer |
|---|---|---|
| Troubleshoot a product, compare plans, explain terms | Approved public manuals, release notes, FAQs and service notices | Same public evidence, matched to a selected product or plan |
| Order, delivery, return or refund status | Explain the general process and offer sign-in | Only approved status fields for an order the customer owns |
| Subscription and billing | Explain public prices and policies | Own plan, renewal date or invoice status; link to the secure portal for documents |
| Support history | Explain how to contact support | Own case number, customer-visible status and next step, never internal comments |
| Issue refunds, change a plan, change identity or payment details | Not permitted | Not permitted in chat; use a separately authorised portal flow or human review |
| Staff knowledge and tools | No access | Still no access, even for an authenticated customer |

### Public help

Run a dedicated model in the customer service zone or use a separately [approved hosted provider](09-cloud-alternatives-and-safety.md). Clearly identify the AI, show a privacy notice and provide a direct human contact option. Support Finnish, Swedish and English where required. Carry forward the product, version, language and steps already tried within the session so customers need not repeat themselves.

Publish reviewed help articles and release notes through the [release process](06-code-building-and-external-capabilities.md). A staff member may use Jira, Confluence, GitHub, Bitbucket, Actions or Pipelines to prepare a public answer, but the public service receives only the approved article. No live staff Onyx queries, internal links, private build logs, staff agents or shared chat memory. Rate-limit requests, cap tool calls and provide an operator shutdown switch.

### Signed-in self-service

Use the existing customer portal outside the staff network. The chatbot can recognise an intent such as "show my latest order" and offer an account control. The application, **not the model**, retrieves and displays the result.

- **Verify each request.** Derive identity and active tenant from the verified portal session. Check account membership, record ownership and field permissions in the account service on every lookup. Never take ownership from a prompt or typed order number. Sign-in alone does not authorise an arbitrary record.
- **Keep the interface small.** Offer named reads such as `my_orders`, `my_subscription` and `my_case_status`. The portal selects from the signed-in user's permitted records. No arbitrary database query, customer directory, raw CRM record, internal ticket notes or account writes.
- **Keep account data out of the model.** Render results directly in private cards, separate from the model prompt, public search index, conversation history, analytics and shared caches. Do not send portal tokens to the model. Minimise and redact personal details customers type into chat. Review retention, provider access and deletion under the [GDPR checklist](13-gdpr-and-data-protection.md).
- **Fail closed.** Clear private cards on logout, account change or expiry. Discard late results for a previous session. If authorisation fails, do not confirm that another account or record exists. Continue with general help or a human contact. If no separate customer API exists, launch public help only.

## Prove it is more helpful

Compare the same approved scenarios against the client's current support process. Include a multi-topic request, a product-version mismatch, an unresolved refund, a language change, an expired session and a request to speak directly to a person.

Measure **correct first-contact resolution**, time to a useful answer, repeat contacts, unnecessary transfers and the quality of handoffs by language. A short chat abandoned by the customer is not a resolution. Inspect wrong answers, not just satisfaction scores. Keep human escalation available for disputed charges, policy exceptions and unresolved issues.

Before enabling account cards, demonstrate that two authorised test customers each see only their own permitted fields, including after account switching, logout and delayed responses. Confirm personal results do not appear in model requests or public logs. Stop rollout on any cross-customer disclosure. Record evidence in the [pilot scorecard](07-delivery-playbook-and-operations.md).
