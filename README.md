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

**Anthropic (9):** [Prompt Engineering Interactive Tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial), [Claude Code 101](https://anthropic.skilljar.com/claude-code-101), [Building with the Claude API](https://anthropic.skilljar.com/claude-with-the-anthropic-api), [Claude Code in Action](https://anthropic.skilljar.com/claude-code-in-action), [Introduction to MCP](https://anthropic.skilljar.com/introduction-to-model-context-protocol), [MCP: Advanced Topics](https://anthropic.skilljar.com/model-context-protocol-advanced-topics), [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents), [Claude Code Best Practices](https://code.claude.com/docs/en/best-practices), [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)

**OpenAI (7):** [A Practical Guide to Building Agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), [How to Build AI Agents](https://academy.openai.com/public/clubs/india-gkubq/videos/how-to-build-ai-agents-2025-06-04), [Function Calling](https://developers.openai.com/api/docs/guides/function-calling), [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs), [Vector Embeddings](https://developers.openai.com/api/docs/guides/embeddings), [Agents SDK](https://openai.github.io/openai-agents-python/), [GPT-5 Prompting Guide](https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide)

**Cursor (4):** [Context](https://cursor.com/learn/context), [Agents](https://cursor.com/learn/agents), [Working with Agents](https://cursor.com/learn/working-with-agents), [Agent docs](https://cursor.com/docs/agent/overview)

**Vercel (4):** [AI SDK Next.js Quickstart](https://ai-sdk.dev/docs/getting-started/nextjs-app-router), [Multi-Modal Agent](https://ai-sdk.dev/cookbook/guides/multi-modal-chatbot), [RAG Agent](https://ai-sdk.dev/cookbook/guides/rag-chatbot), [Next.js AI Chatbot template](https://vercel.com/templates/next.js/nextjs-ai-chatbot)

**Supabase (4):** [Generate Embeddings](https://supabase.com/docs/guides/ai/quickstarts/generate-text-embeddings), [Semantic Search](https://supabase.com/docs/guides/ai/semantic-search), [RAG with Permissions](https://supabase.com/docs/guides/ai/rag-with-permissions), [Automatic Embeddings](https://supabase.com/docs/guides/ai/automatic-embeddings)

**Replit (4):** [Vibe Coding 101](https://docs.replit.com/learn/foundations/vibe-coding-101), [Build with Agent](https://docs.replit.com/learn/build-with-agent), [Effective Prompting](https://docs.replit.com/learn/effective-prompting), [Agent docs](https://docs.replit.com/features/agent/overview)

**Andrej Karpathy (4):** [Intro to Large Language Models](https://www.youtube.com/watch?v=zjkBMFhNj_g), [Deep Dive into LLMs](https://www.youtube.com/watch?v=7xTGNNLPyMI), [Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html), [nanoGPT](https://github.com/karpathy/nanoGPT)

**DeepLearning.AI (3):** [Prompt Engineering for Developers](https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/), [Building Systems with the ChatGPT API](https://www.deeplearning.ai/short-courses/building-systems-with-chatgpt/), [AI Agents in LangGraph](https://www.deeplearning.ai/short-courses/ai-agents-in-langgraph/)

**3Blue1Brown (2):** [But what is a Neural Network?](https://www.3blue1brown.com/lessons/neural-networks), [Transformers](https://www.3blue1brown.com/lessons/gpt)

**Hugging Face (2):** [LLM Course](https://huggingface.co/learn/llm-course/chapter1/1), [AI Agents Course](https://huggingface.co/learn/agents-course/unit0/introduction)

**Notion (2):** [Build your first Custom Agent](https://www.notion.com/help/guides/build-your-first-custom-agent), [Notion API](https://developers.notion.com/docs/getting-started)

**Others (3):** [Simon Willison on coding with LLMs](https://simonwillison.net/2025/Mar/11/using-llms-for-code/), [Prompt Engineering Guide](https://www.promptingguide.ai/), [LangChain docs](https://docs.langchain.com/oss/python/langchain/overview)

The full data, with difficulty, time estimates, and prerequisites, is in [catalog/tutorials.json](catalog/tutorials.json). There are also eight pre-built paths in [catalog/paths.json](catalog/paths.json) (first agent, RAG over your docs, AI-assisted coding, LLM internals, MCP servers, and so on) that the skill adapts rather than building from scratch.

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
