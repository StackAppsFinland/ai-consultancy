# 12 - Start in Finland, expand across the EU

**First offer: a fixed-scope pilot for one workflow, not a hardware sale.** Start with a Finnish engineering, manufacturing or software company that has confidential know-how and a recurring task it can measure. Treat this as a customer hypothesis to test, not a market-size forecast.

> **Suomeksi:** Voiko henkilöstö löytää oikean vastauksen yrityksen omista ohjeista ilman, että luottamuksellisia tietoja lähetetään ulkopuoliseen tekoälypalveluun? Kokeilemme tätä yhdessä rajatussa työtehtävässä. Vertaamme tuloksia nykyiseen työtapaan ja arvioimme kustannukset ennen laitehankintoja.

## Who to approach

| Finnish client | First conversation | Pilot deliverable | Do not include in the initial pilot |
|---|---|---|---|
| Industrial exporter or equipment supplier | Service manager and IT lead: how long does it take to find the right manual revision? | A Finnish answer citing the correct English manual, page and part number | Machine control, customer service histories or safety decisions |
| Software company or R&D team | Engineering lead and IP owner: which work cannot be sent to a hosted coding service? | A reviewed change and independent test results from one approved repository | Production credentials, automatic releases or training on private code |
| Accounting or professional services firm | Partner and data owner: where do reviewers repeatedly look up the same rule? | A cited answer from an approved policy library, tested across two permission groups | Client files, payroll records or personal financial advice |

For banks, healthcare, public authorities and defence suppliers, begin with the client's approval process. A public-document demonstration is not approval to use protected records. See the [industry playbooks](02-industry-playbooks.md) and [sensitive-work decisions](09-cloud-alternatives-and-safety.md).

## A pilot a Finnish buyer can evaluate

1. **Discovery:** use the [worksheet](08-client-intake-checklist.md) to name the sponsor, source owner, reviewer, allowed locations and prohibited actions. Time the existing task including verification. Complete the [GDPR screening](13-gdpr-and-data-protection.md) before importing personal data, including staff identifiers in logs.
2. **Demonstration:** use public or approved non-personal manuals. Compare ordinary search with two [model candidates](10-model-comparison.md) on the same passages. Test the client's existing equipment before obtaining new quotes.
3. **Language check:** ask *"Mikä varaosa sopii tähän laiteversioon?"* against an English parts table. Repeat in Swedish (*"Vilken reservdel passar den här versionen av maskinen?"*) if required. Check inflected Finnish terms, compound words, exact part codes, decimal commas and superseded translations. The answer should request the missing revision rather than guess.
4. **Acceptance:** have a reviewer fluent in each required language record citation accuracy, correct abstentions and minutes spent correcting answers separately. Test an authorised user, a denied user and revoked access. A strong English result cannot compensate for a failed Finnish requirement.
5. **Decision:** present the [scorecard](07-delivery-playbook-and-operations.md), an itemised three-year cost and a recommendation to expand, narrow or stop. Agree on the languages for training, documentation, incident reporting and support.

**Optional second pilot:** once the manuals search works, let a service specialist design [Aino's parts skill](16-in-house-agents.md). Add one approved supplier feed, a catalogue API and a read-only depot inventory lookup. Rehearse the [Tampere scenario](diagrams/12-parts-workflow.svg) with conflicting sources and a failed lookup. Price connector maintenance and skill reviews separately from hardware.

## Quoting and procurement

- For buyers who already run AI, offer a [standalone privacy review](07-delivery-playbook-and-operations.md#privacy-services-for-finnish-and-eu-clients). Specify which sources, user groups and systems are included, what evidence the buyer receives and whether fixes and retesting are covered.
- Quote Finnish B2B work in **EUR excluding VAT**, with VAT and payable total shown separately where applicable. Separate discovery, pilot, hardware, installation, travel, recurring support and exit costs. Record quote validity, installation site, replacement lead time, support hours in `Europe/Helsinki` and who can access equipment returned for repair.
- Use [Finnish VAT guidance](https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/vat/rates-of-vat/) for the applicable rate. Show irrecoverable VAT in the buyer's cost where relevant. For cross-border sales, confirm the buyer's status, place of supply and [service VAT rules](https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/vat/international-commerce/vat-on-international-supply-of-services/). Do not automatically apply Finnish VAT or reverse charge to a mixed hardware and services order.
- For public buyers, check their framework agreements and tender process. Monitor [HILMA](https://www.hankintailmoitukset.fi/) in Finland and [TED](https://ted.europa.eu/en/) for EU notices. Confirm procurement rules for the full anticipated engagement, including options. A pilot does not automatically entitle the supplier to the rollout.

## Checks before expanding

| Decision | Finland first | Repeat for each EU country |
|---|---|---|
| Personal data | Apply the GDPR and relevant Finnish laws, including workplace privacy where applicable. | Check national supplements, employment rules, supervisory authority and impact-assessment lists. |
| AI system | Document intended use, provider and deployer roles. Screen for prohibited or high-risk uses. Check AI literacy and [transparency duties](https://www.traficom.fi/en/ai-regulation/when-do-you-need-disclose-use-ai). | Recheck the [EU AI Act and applicable dates](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), sector authorities and local notices. Reassess if a policy assistant becomes a recruitment or credit decision tool. |
| Sector rules | Check [Finnish NIS2 scope and supervision](https://www.kyberturvallisuuskeskus.fi/fi/nis2-ja-kyberturvallisuuslaki/tarkeaa-tietoa-euroopan-unionin-kyberturvallisuusdirektiivista-nis2), DORA for financial clients and any security accreditation requirements. | Confirm local implementation and sector-specific obligations. Do not assume every client is in scope or that Finnish approval transfers. |
| Delivery | Record Finnish site, support locations, suppliers and evidence of offline operation if required. | Reprice hardware, tax, travel and service coverage. Revalidate languages, source versions and every new support or data access route. |

Keep a country-specific decision record alongside the reusable technical design. Moving from Finland to another EU country can be permitted under the GDPR yet still breach a Finland-only contract.
