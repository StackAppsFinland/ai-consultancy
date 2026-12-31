# 11 - Hardware and indicative prices

**96 GB is one example, not a requirement or upper limit.** A small transcription worker might need much less. A company may already have several terabytes of server RAM, or need a dedicated accelerator system with multiple terabytes of GPU memory. Identify the bottleneck before comparing prices.

Prices are public listing examples reviewed in December 2026, not procurement quotes or guaranteed stock. For [Finnish and EU proposals](12-finland-and-eu.md), compare delivered EUR prices excluding VAT first, then show VAT and the buyer's total. Figures are rounded. Finnish retail prices include VAT; the approximate net column divides by [1.255](https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/vat/rates-of-vat/). Other rows use the seller's stated tax basis. Do not apply Finland's rate to another country's retail price.

## What kind of memory?

| Memory | What a buyer can use it for | What not to assume |
|---|---|---|
| CPU system RAM, usually DDR4 or DDR5 | Large indexes, document processing, virtual machines, CPU inference and models partly offloaded from a GPU | A server with 4 TB of RAM and one 32 GB GPU does not have 4 TB of GPU memory. Moving weights between them can dominate latency. |
| Unified memory, e.g. Apple silicon | CPU and integrated GPU share a physical pool. A larger model can fit without a separate graphics card. | The OS and applications use the same pool. Four computers have four separate pools. |
| Dedicated GPU memory, e.g. GDDR or HBM | Fast model execution, attention caches and parallel requests on the device | Eight 288 GB accelerators have 2,304 GB in aggregate. A single model needs compatible sharding and interconnects to use more than one device. |
| SSD or network storage | Model files, archives, datasets and backups | A 4 TB SSD is not 4 TB of RAM. A machine can store a model it cannot serve interactively. |

## Desktops and workstations

See the [single-workstation pilot](diagrams/01-workstation.svg) for the components that share the machine.

| Example configuration | Memory | Approx. price | Best use and limitation |
|---|---|---|---|
| [ASUS ROG G700, Windows 11 Home](https://www.verkkokauppa.com/fi/product/1025042/ASUS-ROG-G700-pelitietokone-Windows-11-Home-GM700TZ-R9700X02) | 32 GB RAM + RTX 5070 Ti 16 GB | EUR 3,200 incl. Finnish VAT / 2,550 net | Small quantized models, transcription or embeddings. Historical listing, unavailable at review. |
| [Blackstorm 5090 R9, Windows 11 Home](https://www.verkkokauppa.com/fi/product/1016117/Blackstorm-5090-R9-pelitietokone) | 32 GB RAM + RTX 5090 32 GB | EUR 4,999 incl. Finnish VAT / 3,983 net | Single-user coding and model trials. Out-of-stock reference, not a current offer. Check system RAM, power and cooling. |
| [LYNX AI workstation, Windows 11 Pro](https://edshop.edsystem.eu/lynx-ai-workstation-ryzen-9950x-128gb-4tb-ssd-nvme-rtx-pro-6000-blackwell-96g-w11-pro/product-1878474) | 128 GB RAM + RTX PRO 6000 Blackwell Max-Q 96 GB | EUR 21,990 ex VAT | Large single-GPU workstation for engineering. Confirm the precise card and power limit when comparing benchmarks. |
| [Mac Studio M5 Max](https://www.apple.com/fi/shop/buy-mac/mac-studio), 32-core GPU | 36 GB unified | EUR 3,099 incl. Finnish VAT / 2,469 net | Compact development or indexing worker. Limited room for parallel long contexts. |
| [Mac Studio M5 Ultra](https://www.apple.com/fi/shop/buy-mac/mac-studio/m5-ultra-siru-30-ytiminen-prosessori-64-ytiminen-n%C3%A4yt%C3%B6nohjain-96-gt-muistia-1tt-tallennustilaa), 64-core GPU | 96 GB unified | EUR 6,799 incl. Finnish VAT / 5,418 net | General pilot for chat, code or document analysis. Not 96 GB dedicated to inference. |
| [Mac Studio M5 Ultra](https://www.apple.com/fi/shop/buy-mac/mac-studio/m5-ultra-siru-30-ytiminen-prosessori-64-ytiminen-n%C3%A4yt%C3%B6nohjain-256-gt-muistia-1tt-tallennustilaa), 64-core GPU | 256 GB unified | EUR 11,199 incl. Finnish VAT / 8,924 net | Test a larger model on one host before attempting distributed inference. More RAM alone does not accelerate a model that already fits. |
| [Mac Studio M5 Ultra](https://www.apple.com/fi/shop/buy-mac/mac-studio/m5-ultra-siru-36-ytiminen-prosessori-80-ytiminen-n%C3%A4yt%C3%B6nohjain-512-gt-muistia-1tt-tallennustilaa), 80-core GPU | 512 GB unified | EUR 25,279 incl. Finnish VAT / 20,143 net | High-capacity single-host experiments. Benchmark prompt processing and concurrent demand against a GPU server. |

Windows Home examples are price references for lab hardware, not recommendations for a shared corporate service. Check endpoint management, OS entitlement, supported drivers, cooling, service hours and hardware replacement. [Windows 11 x64](https://learn.microsoft.com/en-us/windows/win32/memory/memory-limits-for-windows-releases) supports up to 128 GB on Home, 2 TB on Pro and 6 TB on Pro for Workstations. The CPU, board and available memory modules may impose much lower limits.

## Windows Server and Linux rack systems

Windows Server is an operating system, not a class of accelerator. The same supported x86 hardware may run Windows Server or Linux. A company can keep identity, storage and business applications on Windows while using separate Linux inference workers. Confirm OS, firmware, GPU driver and model-runtime support for the exact combination.

| Example | Installed memory or supported maximum | Approx. hardware price | Practical use |
|---|---|---|---|
| [Dell PowerEdge R760, 2U](https://www.dell.com/en-ie/shop/servers-storage-and-networking/poweredge-r760-rack-server/spd/poweredge-r760/per7601a?view=configurations) | [Up to 8 TB DDR5](https://www.dell.com/en-gb/shop/ipovw/poweredge-r760) across 32 slots | From EUR 22,960 ex VAT in Dell Ireland's configuration, **not** the price for 8 TB | Database, retrieval and virtual machines. Quote the actual processors and populated memory separately. |
| HPE ProLiant DL380 Gen10, refurbished | Request 2 TB DDR4 and dual Xeon Gold 6246R | Obtain a Finnish or EU quote including drives, delivery and warranty. | Example of a single large CPU memory space. Check support life and compare CPU inference latency with a smaller GPU host. |
| [Lenovo ThinkSystem SR950 V3](https://lenovopress.lenovo.com/lp1729-thinksystem-sr950-v3-server) | Up to 32 TB DDR5 with 8 processors and 128 x 256 GB modules | Custom quote; require separate CPU, memory, chassis and support totals | Very large in-memory datasets. Access to memory attached to a different CPU can be slower. Benchmark the actual data layout. |

**Software is extra unless explicitly bundled.** Finnish 16-core Windows Server 2025 listings include [Standard OEM/ROK](https://www.proshop.fi/Kaeyttoejaerjestelmaet/Microsoft-Windows-Server-2025-Standard/3323085) at about EUR 793 ex VAT and [Dell Datacenter ROK](https://www.proshop.fi/Kaeyttoejaerjestelmaet/Dell-Microsoft-Windows-Server-2025-Datacenter/3341193) at about EUR 4,901 ex VAT. These are hardware-linked reseller kits, not interchangeable licences. Confirm eligible hardware, all cores, client access licences, virtualisation and support with the reseller using [Microsoft's licensing guide](https://www.microsoft.com/en-us/windows-server/pricing). Do not assume cloud-connected billing works offline. Linux may have no OS licence fee but enterprise subscriptions and operations still cost money.

## Blades and modular servers

These are **refurbished modules**, not complete standalone machines. The seller's German retail examples include VAT. They are most relevant when a client already owns the matching enclosure and fabric.

| Module | What is included | Approx. module price | What is missing |
|---|---|---:|---|
| [Cisco UCS B200 M5](https://serverando.de/cisco-ucs-b200-m5-blade-server-cto-inkl.-2x-heatsink-1x-ucsb-mlom-40g/ucsb-b200-m5) | Configurable blade, heatsinks and network adapter | EUR 240 | Budget for CPUs, RAM, storage and compatible UCS infrastructure. |
| [HPE Synergy 480 Gen10](https://serverando.de/hpe-synergy-480-gen10-compute-module-2x-silver-4110-2.1ghz-8-core-32gb-ram-2x-sff-e208i-c-sr/sw11893) | Two Xeon Silver 4110 CPUs and 32 GB RAM | EUR 380 | No drives or Synergy frame. Suitable for light supporting services, not a large GPU model. |
| [Dell PowerEdge M640](https://serverando.de/en/dell-poweredge-m640-blade-server-2x-gold-6132-2.60ghz-14-core-512gb-ddr4-h730p-mini-2xsff/sw11214) | Two Xeon Gold 6132 CPUs and 512 GB RAM | EUR 2,990 | No drives or enclosure. Candidate for CPU workers or search indexes, not 512 GB of VRAM. |

For a new installation, quote the frame, management modules, redundant power, fabric switches, adapters, cabling, boot/storage, licenses and support. Do not mix incompatible blade generations. Check whether administration requires a cloud service. Confirm firmware availability and replacement parts before considering used hardware for sensitive work. Compare the complete price with independent rack servers.

## GPU servers for larger models and concurrency

The following are **advertised configuration ranges** from one EU reseller, not independent market averages. Prices exclude VAT. For accelerator systems, request a second quote and a workload demonstration. Check usable memory, topology, power feeds, cooling and support in the final configuration.

| Server | CPU RAM | GPU memory, aggregate | Approx. EUR ex VAT | Main trade-off |
|---|---|---|---:|---|
| [Supermicro SYS-212GB-NR, 2U](https://geniushpc.com/products/supermicro-sys-212gb-nr) | 256 GB | 2 x RTX PRO 6000 Server 96 GB = 192 GB | 38,000-54,000 | Two replicas or a supported split. Check PCIe throughput; do not assume high-speed GPU links. |
| [Supermicro SYS-821GE-TNHR, 8U](https://geniushpc.com/servers/supermicro) | 1-2 TB | 8 x NVIDIA H200 141 GB = 1,128 GB | 253,000-325,000 | High-bandwidth multi-GPU inference. Requires datacentre facilities and sufficient demand. |
| [Supermicro AS-A126GS-TNMR, 10U](https://geniushpc.com/products/supermicro-as-a126gs-tnmr) | 1-2 TB | 8 x AMD Instinct MI355X 288 GB = 2,304 GB | 262,000-352,000 | Large accelerator capacity. Verify ROCm support for the exact model, precision and serving features. |
| [Supermicro SYS-822GS-NB3RT, 8U](https://geniushpc.com/products/supermicro-sys-822gs-nb3rt) | 2 TB | 8 x NVIDIA B300 288 GB nominal = 2,304 GB | 429,000-609,000 | Large CUDA deployment. Confirm usable memory per device, site power and actual utilization. |

## What does roughly 2 TB buy?

![Four CPU blades hold the search and access services. A separate eight-GPU server runs inference with its own device memory.](diagrams/04-blades-and-gpus.svg)

- **Four used Dell M640 blades:** about EUR 11,960 including German VAT for the modules alone. Four separate 512 GB CPU hosts suit parallel indexing, not one large GPU job.
- **One 2 TB CPU server:** a single OS can address the installed RAM. Useful for a large in-memory dataset or batch work when response time permits.
- **Four 512 GB Mac Studios:** EUR 101,116 including Finnish VAT, about EUR 80,571 net. Four unified-memory hosts can serve independent models. Splitting one large model across them requires tested distributed software and networking.
- **One eight-GPU accelerator server:** over 2 TB of aggregate high-bandwidth device memory in the MI355X and B300 examples, in addition to host RAM. The premium buys a different compute and interconnect design, not just capacity.

For comparison, four of the 96 GB Studio configurations cost EUR 27,196 including Finnish VAT, and four 256 GB configurations cost EUR 44,796. These totals cover computers only. Replication improves capacity for simultaneous jobs; it does not let one ordinary process use all four machines' memory.

## Before recommending a purchase

1. Pick two [candidate models](10-model-comparison.md) and the exact precision, context and concurrency to test. At four bits, raw weights alone are about 35 GB for 70B parameters, 335.5 GB for 671B and 800 GB for 1.6T. Add quantization metadata, runtime, caches, buffers and safety margin.
2. Ask the supplier to demonstrate the target workload, including a cold start, sustained busy period and failure of one worker. Measure latency and completed tasks, not just whether the model loads.
3. Use the [three-year cost worksheet](01-sizing-and-hardware.md). Add storage, backup, networking, rack, electrical work, cooling, software, installation, staffing, warranty and replacement cover. Do not use power-supply ratings as measured electricity consumption.
