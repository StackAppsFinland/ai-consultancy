# 14 - AI deployment diagrams

[Open the eight-slide PDF](diagrams/deployment-setups.pdf) for a client discussion. Each heading below links to a standalone, editable SVG. The diagrams show where work happens and which information crosses a boundary, not a complete firewall configuration or a hardware quotation.

**Choose a starting point.** For one user, start with 01. For a shared office, use 02. Compare 03 and 04 if demand justifies dedicated workers. Apply 05 or 06 according to the data policy, then use 07 for external delivery and 08 for personal data. These are design choices, not successive levels of security.

## [01 - Single workstation](diagrams/01-workstation.svg)

![A local user asks an assistant to search approved files and generate a cited answer on the same device.](diagrams/01-workstation.svg)

**Try first:** a Finnish technician asks about an English manual. Compare the answer and time spent checking it with ordinary search. One machine is not necessarily air-gapped: verify the browser, editor, updates and logs. [Finnish pilot example](12-finland-and-eu.md)

## [02 - Shared Windows and Linux service](diagrams/02-shared-lan.svg)

![Staff use an internal gateway. Windows Server supplies identity and files, local search filters by access rights, and a Linux GPU host generates the answer.](diagrams/02-shared-lan.svg)

**Choose when:** several teams share the service but have different document permissions. The gateway must obtain authorised evidence before sending context to the model. The arrows show the request path; responses return through the gateway. [Restricted LAN design](03-security-and-network-architecture.md)

## [03 - Four Mac Studios](diagrams/03-four-macs.svg)

![A router sends work to two chat replicas, a coding Mac or a batch Mac over the internal network.](diagrams/03-four-macs.svg)

**Choose when:** code or batch jobs delay interactive answers. The router picks a worker rather than broadcasting prompts. The two chat replicas provide no redundancy for the gateway, search index or network. [Workload sizing](01-sizing-and-hardware.md)

## [04 - CPU blades and a GPU server](diagrams/04-blades-and-gpus.svg)

![The gateway checks access and obtains permitted excerpts from a blade enclosure before dispatching inference to a separate eight-GPU server.](diagrams/04-blades-and-gpus.svg)

**Choose when:** the client already operates a blade enclosure or needs significant indexing and inference capacity. Four blades here provide 2,048 GB of host RAM in aggregate. Eight accelerators provide 2,304 GB of device memory in aggregate. A model spanning GPUs requires a compatible runtime and interconnect. [Hardware and example prices](11-hardware-and-prices.md)

## [05 - Physical air gap](diagrams/05-air-gap.svg)

![Approved media is carried from an external staging station to an offline verification station. There is no network link across the boundary.](diagrams/05-air-gap.svg)

**Choose when:** policy requires physical separation. The dashed arrow means a person moves approved media, not a network transfer. Local identity, recovery and updates must work disconnected. Approval for classified information is a separate decision. [Isolation profiles](03-security-and-network-architecture.md)

## [06 - Separate private and cloud workspaces](diagrams/06-local-and-cloud.svg)

![Confidential questions stay on site. A separate workspace sends only approved public material to a contracted cloud endpoint. There is no fallback between them.](diagrams/06-local-and-cloud.svg)

**Choose when:** staff can research a published standard in the cloud but must keep their own design private. The two paths do not share indexes, history or automatic routing. If local inference fails, the private request stays local. [Cloud assessment](09-cloud-alternatives-and-safety.md)

## [07 - Private build and external release](diagrams/07-external-release.svg)

![A sandbox builds and tests private code. Export checks and human approval precede a separate system verifying and publishing the approved bundle.](diagrams/07-external-release.svg)

**Choose when:** developers use private tools to build a product for someone outside the organisation. The dashed arrow represents an authorised handoff of one reviewed bundle, not access back into the private network. [Release checklist](06-code-building-and-external-capabilities.md)

## [08 - GDPR record lifecycle](diagrams/08-data-lifecycle.svg)

![A record is indexed and used in a cited answer. Correction or erasure requires reviewing the source, derived copies and restored state.](diagrams/08-data-lifecycle.svg)

**Apply across setups:** the dashed arrows link each processing step to its correction or erasure check. Rehearse with an authorised test record. Include retained chats, caches, exports and backups; document any lawful retention exceptions. [GDPR checks](13-gdpr-and-data-protection.md)

## Reuse in a proposal

Edit the SVG text and shapes for the client's actual site, roles and approved data flows. Keep the accessible title, description and Markdown alternative text in sync. To regenerate the PDF from the repository root with [librsvg](https://gnome.pages.gitlab.gnome.org/librsvg/), run:

```sh
rsvg-convert -f pdf -o docs/diagrams/deployment-setups.pdf docs/diagrams/[0-9][0-9]-*.svg
```

Check label spacing after changing fonts or translating. Store client-specific copies outside this repository.
