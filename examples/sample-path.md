# Your path: a chatbot that answers questions about your team's docs

**6 tutorials · ~10 hours · 4 weeks at 3 hrs/week**

*Built for: codes regularly (TypeScript/Next.js), new to AI · learns by doing*

## Week 1 — How retrieval actually works
> 🎯 By Friday: you can explain embeddings to a teammate, and you've generated real ones from your own text

1. **[Vector embeddings](https://developers.openai.com/api/docs/guides/embeddings)** — OpenAI · 2h · beginner
   *The definitive first-party reference on embeddings for search, clustering, and recommendations, with runnable code for every use case.*
2. **[Generate Embeddings](https://supabase.com/docs/guides/ai/quickstarts/generate-text-embeddings)** — Supabase · 0.5h · beginner
   *Generates embeddings inside an Edge Function with built-in inference — no external API key — making it the lowest-friction on-ramp to vectors.*

## Week 2 — Search that understands meaning
> 🎯 By Friday: a working semantic search over 20 of your team's docs

3. **[Semantic search](https://supabase.com/docs/guides/ai/semantic-search)** — Supabase · 1.5h · intermediate
   *The clearest walkthrough of pgvector distance operators, match functions, and IVFFlat vs HNSW indexing — the retrieval half of every RAG app.*
4. **[Getting Started: Next.js App Router](https://ai-sdk.dev/docs/getting-started/nextjs-app-router)** — Vercel · 1h · beginner
   *The fastest legit path from zero to a streaming AI chatbot with tool calls, using useChat and streamText the way the SDK authors intended.*

## Week 3 — Wire it into a chatbot
> 🎯 By Friday: your chatbot answers a question using YOUR docs as context

5. **[RAG Agent](https://ai-sdk.dev/cookbook/guides/rag-chatbot)** — Vercel · 3h · advanced
   *A complete RAG build — embeddings, pgvector, Drizzle, and retrieval-as-a-tool — that ends with an agent that stores and recalls knowledge, not just a demo.*

## Week 4 — Make it safe to share
> 🎯 By Friday: teammates only see answers from docs they're allowed to read

6. **[RAG with Permissions](https://supabase.com/docs/guides/ai/rag-with-permissions)** — Supabase · 2h · advanced
   *Solves the problem most RAG tutorials ignore — users seeing documents they shouldn't — with Row Level Security applied directly to vector search.*

## Capstone — Ship it
> 🎯 Deploy the chatbot on your team's actual docs and get three teammates to ask it something real. When one answer is wrong, trace why — that debugging is where RAG actually clicks.

---

*Why this order: meaning-as-vectors first (weeks 1–2), because every RAG bug traces back to retrieval; the chat UI is deliberately week 2's lighter second half; permissions last because it modifies a working system.*

*Saved to `~/.learn-ai-faster/progress.json` — I'll check in each Monday. Say "I'm behind" anytime and I'll re-fit the plan, no guilt.*
