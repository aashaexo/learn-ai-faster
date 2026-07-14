# learn-ai-faster

An agent skill that builds you a personalized AI learning path.

There are plenty of good AI tutorials and no good way to sequence them. This repo is two things:

1. A curated catalog of 48 tutorials from Anthropic, OpenAI, Cursor, Vercel, Supabase, Replit, Notion, Andrej Karpathy, Hugging Face, DeepLearning.AI and a few others. Every entry has a difficulty, a realistic time estimate, prerequisites, and one line on why it made the cut. All free (or free-tier), all first-party or from builders whose material I'd recommend anyway.
2. A skill (`SKILL.md`) that turns "I want to build a chatbot over my team's docs" into a week-by-week plan drawn from that catalog, sized to the hours you actually have, and tracks your progress between sessions.

No dependencies, no API keys. The skill is markdown, the catalog is JSON.

## Install

```bash
git clone https://github.com/aashaexo/learn-ai-faster ~/.claude/skills/learn-ai-faster
```

Works with Claude Code out of the box. For other agents (OpenClaw, Cursor), point them at `SKILL.md`.

## Use

Say `/learn-ai-faster`, or just "help me learn AI". It asks what you're trying to build, where you're starting from, and how much time you have, then produces a plan like [this one](examples/sample-path.md). The path is saved to `~/.learn-ai-faster/progress.json`; invoke the skill again later and it checks off what you finished and re-fits the schedule if you fell behind.

The catalog is fetched from this repo at runtime, so new tutorials reach installed copies without a reinstall.

## What's in the catalog

| Source | Entries |
|---|---|
| Anthropic | prompt engineering interactive tutorial, Claude Code 101, Building with the Claude API, both MCP courses, Building Effective Agents, Agent SDK |
| OpenAI | practical guide to building agents, function calling, structured outputs, embeddings, Agents SDK, GPT-5 prompting guide |
| Cursor | the Learn series (context, agents, working with agents), Agent docs |
| Vercel | AI SDK quickstart, multi-modal and RAG cookbook guides, the Next.js AI chatbot template |
| Supabase | embeddings, semantic search with pgvector, RAG with row-level security, automatic embedding pipelines |
| Replit | vibe coding 101, building and prompting with Agent |
| Karpathy | intro to LLMs, the 3.5h deep dive, Zero to Hero, nanoGPT |
| others | 3Blue1Brown's neural net series, Hugging Face LLM + agents courses, three DeepLearning.AI short courses, Notion custom agents, Simon Willison on coding with LLMs, promptingguide.ai, LangChain docs |

There are also eight pre-built paths in [catalog/paths.json](catalog/paths.json) (first agent, RAG over your docs, AI-assisted coding, LLM internals, MCP servers, and so on) that the skill adapts rather than building from scratch.

## Contributing

PRs welcome. Add an entry to `catalog/tutorials.json`:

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
  "prerequisites": ["ids-that-should-come-first"],
  "why": "One honest sentence on why this earns a slot."
}
```

The bar: something you'd recommend to a friend without caveats, free to access, from the source itself or a builder with real track record. CI checks the schema and the link on every PR, and re-checks all links weekly.

## License

MIT
