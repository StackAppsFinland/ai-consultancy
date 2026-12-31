# 10 - Paid, free and open models

Start with the work and the data boundary, not the biggest model. This is a December 2026 buying guide to major families and selected releases, not an inventory of every fine-tune, retired version or quantization. Links point to publishers' terms, plans and model cards. Strengths are reasons to test; they are not measured results on client hardware.

## What does "free" buy?

| Access | What the client gets | What it does not imply |
|---|---|---|
| Free hosted chat or trial | Limited access to a provider's service | No right to download the model, guaranteed capacity or permission to submit confidential data |
| Paid subscription or API | Seats, usage credits or metered calls; enterprise controls vary | Buying chat seats does not necessarily include API access, unlimited usage or local deployment |
| Commercial private deployment | Negotiated rights, support and sometimes a managed installation | Verify required connectivity, licensing checks, data access and exit arrangements before promising offline use |
| Open weights | Downloadable parameters under a specific license, often without a per-token fee | Not necessarily open source, free for commercial use, or cheap to run |
| Open-source AI | Rights and materials to study, modify and share the system; see the [OSI definition](https://opensource.org/ai/open-source-ai-definition) | An MIT or Apache license on weights alone does not establish that training code and data information are available |

**One model can belong to several categories.** A company can run Qwen locally, rent hardware to run it, or pay for a hosted API. Those arrangements have different costs and data flows. Review the [cloud safety guide](09-cloud-alternatives-and-safety.md) before sharing any client material.

## Hosted models and commercial services

Free access applies to the product or eligible endpoints, not necessarily every named model. Follow the pricing links for current region, limits and availability.

| Family | Access | Strength to test | Weakness or trade-off |
|---|---|---|---|
| [OpenAI GPT / ChatGPT](https://chatgpt.com/pricing/) | Free chat, paid seats and [metered API](https://openai.com/api/pricing/) | General reasoning, coding, mixed documents and tool use in one service | Hosted GPT is not a downloadable checkpoint. Tools, files and long reasoning runs change cost and data handling. |
| [Anthropic Claude](https://claude.com/pricing) | Limited free chat, paid plans and API | Compare Haiku for small jobs, Sonnet for everyday code and writing, Opus for demanding reviews | Higher tiers can cost substantially more per answer. Long repository sessions consume limits; no local weights for those models. |
| [Google Gemini](https://ai.google.dev/gemini-api/docs/pricing) | Selected free API quotas, paid API and plans | Pro for complex multimodal work; Flash and Flash-Lite for volume and latency | Price, limits and data terms depend on endpoint and tier. Long media inputs can outweigh a low token rate. |
| [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0) | Paid inference or separately licensed downloadable weights | Multilingual document questions, vision and configurable reasoning | The local version is roughly a trillion parameters with its own license. Do not assume the terms of Mistral Small. |
| [Cohere Command, Embed and Rerank](https://docs.cohere.com/docs/cohere-faqs) | Limited trial, paid production API, negotiated private deployment | Enterprise search with separate retrieval, ranking and generation components | More services to price and operate. Trial access is not production or commercial self-hosting permission. |
| [Amazon Nova Lite](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-lite.html) | Paid via Bedrock | Document, image and video analysis for AWS users | No audio input on this model. Check supported regions, routing and Bedrock feature support. |
| [xAI Grok](https://docs.x.ai/api/models) | Metered API | Compare reasoning and non-reasoning options for text and image tasks | Long-context rates and tool charges can differ; externally sourced claims need verification. |
| [Alibaba Qwen Max, Plus and Flash](https://www.alibabacloud.com/help/en/model-studio/model-pricing) | Paid API; limited regional promotions | Several cost and throughput options for multilingual workloads | Region and context tiers matter. A hosted alias need not match a downloadable Qwen release. |
| [DeepSeek Flash and Pro](https://api-docs.deepseek.com/quick_start/pricing/) | Metered API | Long text, coding and selectable reasoning modes | Alias changes can change results. Cache hits, time bands and reasoning output affect bills. |

**Products are not interchangeable with their underlying models.** [GitHub Copilot](https://github.com/features/copilot/plans) offers free and paid editor integration, but model choice and repository context vary by plan. [Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview) can bring office content into the workflow, but licensing and existing document permissions determine what it can see. [Perplexity's research service](https://docs.perplexity.ai/docs/getting-started/pricing) can combine search and generation; searches cost extra and may reveal the subject of the research. None is a substitute for an offline installation.

## Downloadable general and reasoning models

The license column concerns the linked release, not the whole family. Review the actual license, acceptable-use terms, upstream dependencies, conversion and redistribution obligations before contracting. Check runtime support separately.

| Release | Weight terms | Strength to test | Weakness or trade-off |
|---|---|---|---|
| [Qwen3.6-35B-A3B](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) | Apache 2.0 | One vision and coding candidate for both knowledge work and engineering | Only part of the model activates per token, but all experts need storage. Tool formatting and long prompts require tests. |
| [Qwen3.6-27B](https://huggingface.co/Qwen/Qwen3.6-27B) | Apache 2.0 | Dense alternative for the same code and document cases | Fewer total weights need not mean faster output than the 35B mixture of experts. |
| [OpenAI gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) and [120b](https://huggingface.co/openai/gpt-oss-120b) | Apache 2.0 | Adjustable reasoning and tool use; compare a smaller worker with a larger reviewer | Text only. Requires correct Harmony formatting; not an offline copy of ChatGPT. |
| [Google Gemma 4 E4B](https://huggingface.co/google/gemma-4-E4B-it) and [31B](https://huggingface.co/google/gemma-4-31B-it) | Apache 2.0 | Compare compact and larger multimodal assistants | Modalities and runtime support differ by size. [Gemma 3](https://huggingface.co/google/gemma-3-27b-it) has different terms. |
| [Mistral Small 3.2 24B](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506) | Apache 2.0 | Mid-size image and text assistant for forms and tool calls | Dense model; verify image preprocessing and throughput on batches of pages. |
| [IBM Granite 4.0 H Small](https://huggingface.co/ibm-granite/granite-4.0-h-small) | Apache 2.0 | Long text, retrieval-backed answers and function calls | Hybrid architecture needs compatible serving software; separate document vision pipeline. |
| [Microsoft Phi-4-mini-instruct](https://huggingface.co/microsoft/Phi-4-mini-instruct) and [SmolLM3-3B](https://huggingface.co/HuggingFaceTB/SmolLM3-3B) | MIT; Apache 2.0 respectively | Small local classifiers, routing and short extraction tasks | Test ambiguity and rare terms before trusting small models with multi-document decisions. |
| [Meta Llama 3.3 70B Instruct](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) | Llama 3.3 Community | Mature text baseline with many serving options | Dense 70B, no vision and custom terms. For Llama 4 multimodal models, [Meta's EU restriction](https://github.com/meta-llama/llama-models/blob/main/models/llama4/USE_POLICY.md) distinguishes EU-based licensees from end users of integrated products. |
| [DeepSeek R1 Distill Qwen 32B](https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-32B) | MIT; check Qwen base notices | Test mathematical explanations and code reasoning without the full R1 footprint | Distillation does not reproduce full R1 behavior. Verbose answers can occupy a worker for longer. |
| [Z.ai GLM-4.7-Flash](https://huggingface.co/zai-org/GLM-4.7-Flash) | MIT | Compact mixture-of-experts alternative for coding and tool workflows | Validate reasoning delimiters, tool parsing and batching with the chosen engine. |
| [NVIDIA Nemotron 3 Nano 30B](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16) | NVIDIA Nemotron Open Model License | Hybrid model for long-running tool and reasoning tasks | Custom terms and architecture; verify support outside the intended accelerator stack. |
| [Cohere Command R+](https://huggingface.co/CohereLabs/c4ai-command-r-plus-08-2024) and [Aya Expanse 8B](https://huggingface.co/CohereLabs/aya-expanse-8b) | CC BY-NC 4.0 | Retrieval and multilingual research, respectively | **Non-commercial downloads.** Obtain separate rights for commercial work; a paid consultancy pilot is not automatically exempt. |

## Open research and Finnish-language options

| Release | Strength | Limitation |
|---|---|---|
| [Ai2 Olmo 3](https://allenai.org/blog/olmo3) - [7B Instruct](https://huggingface.co/allenai/Olmo-3-7B-Instruct) and [32B Think](https://huggingface.co/allenai/Olmo-3-32B-Think) | Apache 2.0 weights plus published training code, data and intermediate checkpoints. Useful when the client needs to study how the model was made. | Reproducing training is still expensive. Openness does not establish Finnish fluency or domain accuracy. |
| [LumiOpen Poro 34B Chat](https://huggingface.co/LumiOpen/Poro-34B-chat) | Apache 2.0; explicitly chat-tuned in Finnish and English | Some instruction material was machine-translated. Ask native speakers to check legal and technical phrasing. |
| [LumiOpen Viking 13B](https://huggingface.co/LumiOpen/Viking-13B) | Apache 2.0; Nordic-language base for adaptation | A pretrained base, not a ready-made instruction assistant. Budget for adaptation and evaluation. |
| [EuroLLM 9B Instruct](https://huggingface.co/utter-project/EuroLLM-9B-Instruct) | Apache 2.0; EU languages including Finnish and Swedish, with translation tuning | Translation quality is not evidence of reliable financial reasoning or tool calls. |
| [Swiss AI Apertus 8B Instruct](https://huggingface.co/swiss-ai/Apertus-8B-Instruct-2509) | Apache 2.0 weights; broad multilingual coverage and training transparency | Review the access policy and test each required language rather than relying on the language count. |

## Large infrastructure candidates

These are options for a larger server or distributed installation, not default upgrades. The following releases each exceed 200 billion total parameters. At four bits per parameter even 200B takes 100 GB for the raw weights alone. [Size the hardware](01-sizing-and-hardware.md) for the actual artifact, concurrent context, bandwidth and recovery plan.

| Release | Strength | Limitation |
|---|---|---|
| [DeepSeek R1](https://huggingface.co/deepseek-ai/DeepSeek-R1), [V4 Flash](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash) and [V4 Pro](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro) - MIT | Compare reasoning-heavy work with long-context analysis | Very different memory requirements across variants. Verify the attention implementation before buying hardware. |
| [Mistral Large 3 675B](https://huggingface.co/mistralai/Mistral-Large-3-675B-Instruct-2512) - Apache 2.0 | Multilingual vision and text under permissive weight terms | Large expert set; interconnect and placement can dominate latency. |
| [Z.ai GLM-5](https://huggingface.co/zai-org/GLM-5) - MIT | Multi-step software engineering and planning | High resident weight cost; compare completed changes with a smaller coder before scaling. |
| [Moonshot Kimi K2.5](https://huggingface.co/moonshotai/Kimi-K2.5) - modified MIT | Visual reasoning and coding from screenshots | Trillion-scale weights and extra license conditions. Model files alone do not provide an orchestration system. |
| [MiniMax M2.5](https://huggingface.co/MiniMaxAI/MiniMax-M2.5) - modified MIT | Tool-driven coding and office workflows | Check additional license terms and total cost across repeated tool calls. |

## Specialists that can beat a bigger chat model on one task

| Job | Candidate and terms | Strength | Weakness |
|---|---|---|---|
| Inline code completion | [Qwen2.5-Coder 7B](https://huggingface.co/Qwen/Qwen2.5-Coder-7B), Apache 2.0; [StarCoder2 7B](https://huggingface.co/bigcode/starcoder2-7b), BigCode OpenRAIL-M | Fill a gap between existing lines without generating an entire file | Base models, not chat assistants. Editor formatting matters; review OpenRAIL use restrictions. |
| Repository changes | [Devstral Small 2 24B](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) and [Qwen3-Coder 30B](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct), Apache 2.0 | Multi-file edits and tool use | Need a [controlled runner and independent tests](06-code-building-and-external-capabilities.md). Tool loops multiply load. |
| Search | [BGE-M3](https://huggingface.co/BAAI/bge-m3), MIT; [Qwen3 Embedding 0.6B](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B), Apache 2.0 | Find related passages across different wording and languages | Cannot answer questions. Changing embeddings generally requires rebuilding the index. |
| Sort search results | [BGE Reranker v2 M3](https://huggingface.co/BAAI/bge-reranker-v2-m3), Apache 2.0 | Reorder authorized passages for relevance | Adds latency and cannot rescue a missing source. |
| Parse PDFs | [Granite Docling 258M](https://huggingface.co/ibm-granite/granite-docling-258M), Apache 2.0 | Extract page structure and tables locally | Verify decimal separators, merged cells and reading order against the original. |
| Speech to text | [Whisper large-v3-turbo](https://huggingface.co/openai/whisper-large-v3-turbo), MIT | Offline transcription of approved recordings | Does not reliably identify speakers; check names, numbers and noisy sections. |

## How to choose without testing everything

- **Finnish bank:** compare Poro Chat and Qwen on the same permitted Finnish policies. Ask questions in Swedish too. Score correct citations, refusals and reviewer corrections separately.
- **Software company:** compare Devstral and Qwen3-Coder on the same repository change. Measure accepted changes per engineer-hour, not generated lines. Evaluate inline completion separately.
- **R&D lab:** compare Olmo for provenance with a reasoning model for technical work. Verify calculations independently. Use public material only for an approved cloud comparison.
- **Defence:** filter by authorized environment, license, supply chain and support personnel first. No model in this list is approved for classified work by virtue of its name or license.

Record the exact model ID, revision, weight source, license, runtime, input mix and date alongside the [pilot scorecard](07-delivery-playbook-and-operations.md). Compare **cost per accepted task**: include seats, tokens, retries, search and human review for hosted work; use allocated hardware, power, operations and the same review costs for local work. A free download is not a zero-cost service.
