# Learn AI Faster 🎓

**Your agent builds you a personalized AI learning path — from a hand-curated catalog of the best tutorials on the internet.**

Stop bookmarking tutorials you'll never open. Tell your agent what you want to build, how much time you have, and how you like to learn. It assembles a week-by-week path from 48 curated, link-checked tutorials — then tracks your progress and adjusts the plan as you go.

```
You:  /learn-ai-faster
Agent: What do you want to be able to build?
You:  a chatbot that answers questions about my team's docs
Agent: [builds you a 4-week RAG path, fitted to your 5 hrs/week, saves it, checks in weekly]
```

## Quick start

**Claude Code**

```bash
git clone https://github.com/aashaexo/learn-ai-faster ~/.claude/skills/learn-ai-faster
```

Then in any session: `/learn-ai-faster` (or just say "help me learn AI").

**Any other agent** (OpenClaw, Cursor, etc.): clone the repo and point your agent at `SKILL.md` — it's plain markdown instructions, no dependencies, no API keys.

## What you get

- **An interview, not a form** — the agent asks what you want to *build* (not "what topics interest you"), your level, your weekly hours, and the tools you already use
- **A sequenced path** — prerequisite-ordered, fitted to your real time budget, with a concrete "you'll have built X" outcome every week and a capstone project at the end
- **Progress tracking** — your path lives in `~/.learn-ai-faster/progress.json`; come back anytime and the agent picks up where you left off, re-plans when you fall behind, and never guilts you
- **Fresh catalog** — the agent pulls the latest `tutorials.json` from this repo, so new tutorials reach you without reinstalling

## Default Sources

### AI Labs (16)

| Source | What's in the catalog |
|---|---|
| **Anthropic** (9) | Prompt Engineering Interactive Tutorial · Claude Code 101 · Building with the Claude API · Claude Code in Action · Intro to MCP · MCP Advanced Topics · Building Effective AI Agents · Claude Code Best Practices · Agent SDK |
| **OpenAI** (7) | A Practical Guide to Building Agents · How to Build AI Agents · Vector Embeddings · Structured Outputs · Function Calling · Agents SDK · GPT-5 Prompting Guide |

### Builder Tools (16)

| Source | What's in the catalog |
|---|---|
| **Cursor** (4) | Context · Agents · Working with Agents · Cursor Agent docs |
| **Vercel** (4) | AI SDK Next.js Quickstart · Multi-Modal Agent · RAG Agent · Next.js AI Chatbot template |
| **Supabase** (4) | Generate Embeddings · Semantic Search · RAG with Permissions · Automatic Embeddings |
| **Replit** (4) | Vibe Coding 101 · Build with Agent · Effective Prompting · Replit Agent docs |

### Builders & Courses (16)

| Source | What's in the catalog |
|---|---|
| **Andrej Karpathy** (4) | Intro to LLMs · Deep Dive into LLMs · Neural Networks: Zero to Hero · nanoGPT |
| **DeepLearning.AI** (3) | Prompt Engineering for Developers · Building Systems with the ChatGPT API · AI Agents in LangGraph |
| **3Blue1Brown** (2) | But what is a Neural Network? · Transformers |
| **Hugging Face** (2) | LLM Course · AI Agents Course |
| **Notion** (2) | Build your first Custom Agent · Notion API |
| **Simon Willison, Prompting Guide, LangChain** (3) | Using LLMs for Code · Prompt Engineering Guide · LangChain docs |

## Pre-built paths

Eight goal-shaped paths the agent adapts to you, from `catalog/paths.json`:

🤖 Build your first AI agent · 📚 Chat with your docs (RAG) · ⚡ Code 10x faster with AI · 🔬 Understand LLMs under the hood · 🚢 Ship an AI feature in your app · 🔌 Build MCP servers · ✨ AI for non-coders · 🎯 Prompt engineering mastery

See a real generated path in [examples/sample-path.md](examples/sample-path.md).

## How it works

1. `SKILL.md` teaches your agent to interview you and build the path — [prompts/](prompts/) holds the templates (edit them to change the tone, format, or check-in style)
2. `catalog/tutorials.json` is the database: every entry has topics, difficulty, honest time estimates, prerequisites (it's a DAG, so paths sequence correctly), and a one-line *why it earns its slot*
3. CI validates the schema and link-checks every URL weekly, so the catalog stays alive

## Contributing

Know a tutorial that belongs here? PRs welcome. Add an entry to `catalog/tutorials.json`:

```json
{
  "id": "source-short-name",
  "title": "Exact Title",
  "source": "Source Name",
  "url": "https://...",
  "topics": ["agents", "tool-use"],
  "format": "interactive | course | guide | video | notebook | docs | template",
  "difficulty": "beginner | intermediate | advanced",
  "est_hours": 2,
  "prerequisites": ["ids-of-entries-that-come-first"],
  "why": "One punchy sentence on why this earns its slot."
}
```

The bar: first-party or top-tier builder content, free (or generously free-tier), and something you'd genuinely recommend to a friend. CI runs the link check on your PR automatically.

## License

MIT
