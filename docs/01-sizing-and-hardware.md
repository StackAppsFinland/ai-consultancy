# 01 — Size the service before buying the cluster

A 50-person software team can keep more requests in flight than a 1,000-person factory. Start with the [intake worksheet](08-client-intake-checklist.md). Get the busiest interval per workflow, not just seats or daily users.

Use the [model comparison](10-model-comparison.md) to select the workload and the [hardware price guide](11-hardware-and-prices.md) to shortlist platforms. The four-Mac layout below is one example, not a minimum or maximum.

## From headcount to test load

The example below assumes **one chat request per ten employees per busy minute** and **24 seconds of service per request** with no queue. These are invented inputs for arithmetic, not industry averages or Mac benchmarks. Replace both with observations. Count each model call in an agent loop separately, not one call per developer.

| Employees | Example calls/min | Mean simultaneous calls | What to compare in a pilot |
|---:|---:|---:|---|
| 25 | 2.5 | 1 | One existing workstation or a small dedicated worker with internal search |
| 50 | 5 | 2 | One vs two chat replicas; isolate batch jobs if other workloads compete |
| 100 | 10 | 4 | Independent workers vs a batched GPU server at the same quality target |
| 250 | 25 | 10 | Separate interactive chat, coding and batch queues; measure each pool |
| 500 | 50 | 20 | Replicated pools plus redundant gateway and data services |
| 1,000 | 100 | 40 | Load by department and site, including a lost server and peak overlap |

`mean in service = calls per minute × mean service seconds / 60`. For the 50-person firm, eight additional coding calls/minute at 45 seconds each add **six** calls in service. Test chat and code together. A mean of eight is not a peak, a queue limit or a guarantee that eight slots are sufficient.

Replay the measured arrival pattern, including bursts and long prompts. For each pool record input and output tokens, queue wait, time to first visible token, completion time, timeouts, peak memory and sustained completions/minute. Separate warm and cold runs. Reject a rate if the queue grows or the agreed 95th-percentile latency or quality target fails.

**Worked procurement rule:** if one replica sustained 6 calls/min at the agreed targets and peak demand were 10 calls/min, two replicas would be the arithmetic minimum (`ceil(10/6)`). Test three if one must be removable. This is an example, not a measured rate. Retest the whole path under load with one replica unavailable; shared search, storage or gateway capacity may dominate.

## Worked example: four Mac Studios, 96 GB each

[Apple's 2025 Mac Studio specifications](https://support.apple.com/en-us/122211) list a 96 GB M3 Ultra, a 256 GB option and a 128 GB option on the higher M4 Max configuration. Check orderability and local pricing. Use 10Gb Ethernet for this layout; independent replicas need no Thunderbolt mesh.

```text
Managed clients -> internal gateway -> permission-aware retrieval -> model router
                                         |                           |-- Mac 1: chat A
                                  local source/index                 |-- Mac 2: chat B
                                                                     |-- Mac 3: coding
Separate sandbox runners and local package mirror                    `-- Mac 4: batch
```

- Start with one [candidate model](04-model-and-inference-stack.md) and local search. Add the second Mac for measured queue pressure or maintenance cover, the third for sustained code traffic and the fourth for OCR, indexing or evaluation. If idle, do not buy them. If chat dominates, test a third chat replica instead.
- Host identity integration, gateway, index, database and monitoring on supported internal infrastructure. One Linux host is a pilot convenience and a single point of failure. A second chat replica cannot recover a lost database, coding worker, switch or power circuit.
- Four 96 GB hosts provide 384 GB **in aggregate**, not to a single process. Per host budget for loaded weights, per-request attention cache and recurrent state, runtime buffers, other models, macOS and margin. Check swap and memory pressure at the longest admitted prompt and maximum simultaneous outputs.
- As a screening calculation, 235 billion parameters at exactly four bits require 117.5 GB of weight payload alone. That cannot fit on a 96 GB Mac. Quantization metadata and runtime allocations add more. A mixture-of-experts model still needs the inactive experts available.
- Sharding splits a model across hosts; it does not create replicas. Only trial it when a larger model improves a held-out task materially. Verify runtime, OS, topology and link support, then measure communication costs and failure recovery. Compare against one larger-memory host and a Linux GPU server with batching. Do not override OS memory limits to make a proposal fit.

## Site and cost worksheet

Ask facilities to check maximum electrical load, local circuit limits, cooling, ventilation, cabinet clearances and UPS runtime at measured load. Include networking, storage and the services host. Test graceful shutdown and authorized disk unlock after power loss. Keep an independent encrypted backup and measure restore time.

| Input | Evidence to collect |
|---|---|
| Upfront | Dated quotes for compute, storage, network, rack, UPS, installation, integration, evaluation and training |
| Recurring | Metered power and cooling, support, staff hours, backup, maintenance, licensing and replacement reserve |
| Alternative | Actual spend that can be retired, migration overlap and tools the client must retain |
| Value | Completed, reviewed tasks per month and time saved **after** correction and review |

Use one currency, tax basis and horizon. `annual electricity = average kW × hours powered × price/kWh`. For example, 0.8 kW around the clock at EUR 0.20/kWh costs EUR 1,401.60 per 365-day year before any separately metered cooling. Do not use a power supply rating as average draw.

`three-year cost = upfront + 3 × annual recurring` for constant costs. Compare with the same scope and availability. Simple payback in years is incremental upfront cost divided by annual cash savings **only if savings are positive**. Do not count staff time as cash savings without a realizable budget change. If cloud use is prohibited, compare with the existing permitted workflow instead.
