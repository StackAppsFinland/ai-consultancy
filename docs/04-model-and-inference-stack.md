# 04 — Worked pilot: comparing two Qwen models on a Mac

Select the [model family](10-model-comparison.md) and [hardware](11-hardware-and-prices.md) first. This example uses MLX on Apple silicon. On a Windows or Linux machine use a compatible model format and runtime, and repeat the measurements rather than carrying over Mac results.

**Pilot candidate: Qwen3.6-35B-A3B, 4-bit MLX conversion.** Try it on one 96 GB Mac Studio for cited company answers and code changes. Testing one model for both tasks makes it easier to tell whether a specialist is worth another service. No local benchmark or client approval is implied.

## What we can verify before installation

| Evidence | Implication |
|---|---|
| [Publisher's model card](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) lists a vision encoder, 35B total parameters, 3B activated and 262,144 tokens of native context. | The model can be evaluated on text and images. Active parameters do not describe resident memory or guarantee decode speed. The advertised context is not a multi-user service limit. |
| [Upstream Apache 2.0 license](https://huggingface.co/Qwen/Qwen3.6-35B-A3B/blob/main/LICENSE) | Review client procurement policy, model provenance and applicable notices for the exact distribution. Check the runtime, conversion and any redistributed components separately. |
| [Community conversion, revision 38740b8](https://huggingface.co/mlx-community/Qwen3.6-35B-A3B-4bit/tree/38740b847e4cb78f352aba30aa41c76e08e6eb46) has four weight shards totalling about **20.4 GB** on disk. | A plausible single-node trial, not a runtime memory figure. This is a third-party conversion, not the publisher's original checkpoint. If disallowed, convert the approved upstream weights internally or choose another approved model. |

## Compare before promoting

1. **Freeze the baseline.** Compare with the client's current approved workflow and, if available, [Qwen3.5-35B-A3B at 4-bit](https://huggingface.co/mlx-community/Qwen3.5-35B-A3B-4bit) on the same host. Use the same questions, retrieved evidence, repository revisions, tool permissions and output budgets. Record model-specific templates and reasoning settings. Never send private test inputs to a hosted benchmark.
2. **Stage offline.** On a separate intake system record the source revision, conversion recipe or provenance, shard digests, tokenizer, processor, chat template, license, macOS build and pinned runtime dependencies. Review and sign the manifest. Verify it locally and cold-start from local paths without network downloads. Keep the previous complete bundle for rollback.
3. **Exercise real cases.** Use held-out policies including a superseded version, an unanswered question and a restricted matter. For code, start with an approved small change in a disposable checkout, run independent tests and have an engineer review the diff. For vision, compare required fields to a checked scan, not a model-generated answer key.
4. **Find a service limit.** As a starting experiment cap each request at 8,192 total tokens including retrieved text, reasoning and output. Compare 1, 2 and 4 simultaneous requests; repeat at 32,768 tokens if the workflow needs it. Record truncation, quality, peak memory, swap and first visible answer latency. Reject oversized input explicitly rather than silently dropping evidence. Test longer contexts separately before offering them.
5. **Choose per task.** Use the [pilot scorecard](07-delivery-playbook-and-operations.md). If retrieval misses the right passage, fix search first. If the evidence is right but generation fails, compare higher precision or a different model. If quality passes but queues grow, compare replicas or batching. Keep the incumbent when the gain does not cover the extra work.

## Minimal serving stack

- **On Apple silicon:** trial `mlx-vlm` with the MLX artifact. Verify text, image and tool formatting independently. A different backend such as `llama.cpp` needs a supported architecture and compatible artifact, not the MLX directory. On Linux GPUs, evaluate vLLM or SGLang with a supported checkpoint if batching matters.
- **At the gateway:** authenticate individual users, enforce workspace limits and bound queue depth, output, time and tool calls. Route only to approved local endpoints. Disable hosted fallback, telemetry and remote assets. If a pool fails, queue briefly or return unavailable. Do not silently switch to a less restricted service.
- **For knowledge:** start with lexical search and a local embedding model if it improves recall. Version the index with its embedding model. Rebuild and test a parallel index before changing embeddings; keep the previous matching pair available.
- **For development:** add a fill-in-the-middle completion model only if typing latency or completion quality warrants it. Test the actual editor offline. Repository edits and inline suggestions have different input formats and latency budgets.
- **For optional features:** measure OCR, transcription, reranking and prefix caching separately. Disable shared prompt caching unless the runtime isolates authorization scopes and supports invalidation. Require a fresh comparison after changing quantization, runtime or cache policy.
