# Path: a chatbot that answers questions about your team's docs

6 tutorials, about 10 hours. 4 weeks at ~3 hrs/week.

Built for someone who codes regularly (TypeScript/Next.js), is new to AI, and learns by doing.

## Week 1: how retrieval works

Goal: you can explain embeddings to a teammate, and you've generated real ones from your own text.

1. [Vector embeddings](https://developers.openai.com/api/docs/guides/embeddings) (OpenAI, 2h, beginner)
   First-party reference on embeddings for search and clustering, with runnable code for each use case.
2. [Generate Embeddings](https://supabase.com/docs/guides/ai/quickstarts/generate-text-embeddings) (Supabase, 30min, beginner)
   Embeddings inside an Edge Function with built-in inference, no external API key. The lowest-friction start with vectors.

## Week 2: search that understands meaning

Goal: working semantic search over 20 of your team's docs.

3. [Semantic search](https://supabase.com/docs/guides/ai/semantic-search) (Supabase, 1.5h, intermediate)
   pgvector distance operators, match functions, IVFFlat vs HNSW indexing. The retrieval half of every RAG app.
4. [Getting Started: Next.js App Router](https://ai-sdk.dev/docs/getting-started/nextjs-app-router) (Vercel, 1h, beginner)
   Zero to a streaming chatbot with useChat and streamText, the way the SDK authors intended.

## Week 3: wire it into a chatbot

Goal: your chatbot answers a question using your docs as context.

5. [RAG Agent](https://ai-sdk.dev/cookbook/guides/rag-chatbot) (Vercel, 3h, advanced)
   A complete RAG build: embeddings, pgvector, Drizzle, retrieval-as-a-tool. Ends with an agent that stores and recalls knowledge, not a demo.

## Week 4: make it safe to share

Goal: teammates only see answers from docs they're allowed to read.

6. [RAG with Permissions](https://supabase.com/docs/guides/ai/rag-with-permissions) (Supabase, 2h, advanced)
   Row Level Security applied directly to vector search. Most RAG tutorials skip this; you can't, if real people will use it.

## Capstone

Deploy on your team's actual docs and get three teammates to ask it something real. When an answer is wrong, trace why. That debugging is where RAG clicks.

---

Why this order: retrieval first (weeks 1 and 2) because most RAG bugs are retrieval bugs, chat UI as week 2's lighter half, permissions last because it modifies a working system.

Saved to `~/.learn-ai-faster/progress.json`. Invoke the skill again anytime to check off progress or re-fit the schedule.
