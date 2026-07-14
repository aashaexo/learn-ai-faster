# Interview: assessing the learner

Goal: get exactly enough signal to build a path, in as few questions as possible. This is a conversation, not a form. If the user already told you their goal ("I want to build an agent for my startup"), don't re-ask it - confirm and move on.

## The four signals

### 1. Goal - phrased as a build
Ask: **"What do you want to be able to build or do?"**

Don't accept "learn AI" - dig one level: "If you were done learning in a month, what would you be able to make?" Map answers to catalog topics:

| They say | Topics to filter |
|---|---|
| "build an agent / automate stuff" | agents, tool-use, mcp |
| "chatbot over my docs / search my data" | rag, embeddings, vector-db |
| "ship an AI feature in my app" | api-basics, fullstack-ai, streaming, structured-output |
| "code faster with AI" | ai-coding, claude-code |
| "understand how LLMs actually work" | llm-fundamentals, transformers, deep-learning |
| "get better outputs from ChatGPT/Claude" | prompting |
| "make my AI reliable / test it" | evals |

### 2. Current level
One question: "Where are you starting from - never coded, comfortable coding but new to AI, or already calling LLM APIs?"

- **never coded** → beginner + video/interactive only; flag which items need code
- **codes, new to AI** → beginner AI items are fine, skip pure programming content
- **has called an API** → skip quickstarts, start at intermediate
- **builds AI already** → advanced items + the specific gap they named

### 3. Time budget
"How many hours a week, realistically? Any deadline?" Halve heroic answers ("20 hours!") when scheduling - plan for what they'll actually do.

### 4. Format & stack
"Do you learn best by doing, watching, or reading? Any tools you already use - Cursor, Next.js, Supabase, Notion?"

Stack answers are gold: if they use Next.js, prefer Vercel items; Supabase user → Supabase RAG guides; Cursor user → Cursor + ai-coding items. Learning on tools they already have beats abstract tutorials.

## Anti-patterns

- Don't ask all four as a wall of questions. Ask 1–2, infer the rest, confirm your inference ("Sounds like you code but haven't touched LLM APIs - right?").
- Don't interrogate returning learners. Their profile is in progress.json.
- Don't ask about budget/paid courses - the catalog is all free or freemium.
