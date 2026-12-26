# LLM/Agent Engineering Academy

**Open-source, static-site courses on building LLM agents, with interactive playgrounds.**

6 academies, 74 chapters, free.

[![Live Demo](https://img.shields.io/badge/Live-Demo-blue?style=for-the-badge)](https://aptsalt.github.io/context-engineering-academy)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/aptsalt/context-engineering-academy?style=for-the-badge)](https://github.com/aptsalt/context-engineering-academy)

---

## Screenshots

### Homepage — 6 Academy Cards

![Homepage](public/screenshots/homepage.png)

### Interactive Playgrounds

Toggle context components on and off to see a different example response. The playgrounds are scripted demos: every response and 0-100 score is a fixed, authored value, no model is called, and nothing is measured. The Context Engineering playground has 5 scenarios and the other five have 3 each.

| Empty (scripted score 5) | Partial (scripted score 45) | Full (scripted score 95) |
|:---:|:---:|:---:|
| ![Empty](public/screenshots/playground-context-engineering-academy-empty.png) | ![Partial](public/screenshots/playground-context-engineering-academy-partial.png) | ![Full](public/screenshots/playground-context-engineering-academy-full.png) |

| Observability Playground | RAG Playground | Multi-Agent Playground |
|:---:|:---:|:---:|
| ![Observability](public/screenshots/playground-agent-observability-academy-full.png) | ![RAG](public/screenshots/playground-agentic-rag-academy-full.png) | ![Multi-Agent](public/screenshots/playground-multi-agent-orchestration-academy-full.png) |

| Evals Playground | Tool Use Playground |
|:---:|:---:|
| ![Evals](public/screenshots/playground-llm-evals-academy-full.png) | ![Tool Use](public/screenshots/playground-tool-use-mcp-academy-full.png) |

---

## Academies

| Academy | Chapters | What You Learn |
|---------|:-------:|----------------|
| **Context Engineering** | 11 | System prompts, tools, memory, RAG, few-shot, conversation history. The 6 core components and 4 strategies (Write, Select, Compress, Isolate). |
| **Agent Observability** | 13 | Tracing, structured logging, metrics, dashboards, cost tracking. LangSmith, Phoenix, Langfuse, Braintrust. |
| **LLM Evals** | 13 | Golden datasets, LLM-as-judge, regression testing, CI/CD pipelines. promptfoo, Braintrust, eval-driven development. |
| **Agentic RAG** | 13 | Chunking strategies, hybrid search, reranking, Self-RAG, corrective RAG, Graph RAG, multimodal RAG. |
| **Multi-Agent Orchestration** | 12 | Sequential, parallel, hierarchical, swarm patterns. CrewAI, AutoGen, LangGraph. Task decomposition, error recovery. |
| **Tool Use & MCP** | 12 | Tool design, Model Context Protocol, MCP servers, tool selection & routing, security, production architecture. |

Each academy includes:
- Interactive code examples (bad vs. good patterns with explanations)
- Anti-patterns with severity levels and fixes
- Best practices checklists
- Curated resources (papers, blogs, repos)
- Interactive playground with scripted responses and scores

---

## One measurement you can reproduce

Trimming one tool result (a committed synthetic list of 50 orders, compact JSON, o200k_base tokenizer):

- Raw result: 7336 tokens
- Keep only 4 fields: 1792 tokens (24.4% of raw)
- Keep 4 fields, first 5 orders plus a total count: 188 tokens (2.6% of raw)

After `npm ci`, `npm run measure` recomputes these offline and `npm test` checks that the lesson (Tool Use & MCP, Designing Tools) shows the same numbers. Other data and tokenizers give other numbers, and fewer tokens does not by itself mean better answers.

---

## Enterprise edition (design stage, not implemented)

The idea is to replace the generic examples with ones built from a team's own codebase, docs and incidents. What exists in this repo today:

- `enterprise/api/routes.ts`: TypeScript request and response types and notes for a planned API (`/api/ingest`, `/api/contextualize/:academy`, `/api/scenarios/:academy`, `/api/progress/:team`). There are no route handlers and no server.
- `src/lib/content-provider.ts`: an interface that separates course content from the UI.

See [enterprise/README.md](enterprise/README.md) for the design notes.

---

## Getting Started

Requires Node.js 22.12 or newer (`.nvmrc` pins 26, which CI uses).

```bash
git clone https://github.com/aptsalt/context-engineering-academy.git
cd context-engineering-academy
npm ci
npm run dev        # http://localhost:3000/context-engineering-academy

npm run lint
npm test
npm run measure
npm run typecheck
npm run build      # static export to out/
```

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, static export)
- **Language:** TypeScript 6.0 (strict mode)
- **UI:** React 19.3, Tailwind CSS 4.3, shadcn/ui
- **Icons:** Lucide React 1.x
- **State:** React hooks only (no external state library)
- **Deployment:** GitHub Pages

## Architecture

Design, trade-offs and what is not built: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

```
src/
├── app/                              # Next.js App Router pages
│   ├── page.tsx                      # Homepage
│   ├── globals.css                   # OKLch color system
│   ├── context-engineering-academy/  # Academy page + playground
│   ├── agent-observability-academy/
│   ├── llm-evals-academy/
│   ├── agentic-rag-academy/
│   ├── multi-agent-orchestration-academy/
│   └── tool-use-mcp-academy/
├── components/
│   ├── ui/                           # shadcn/ui primitives
│   ├── playground/                   # Interactive playground (10 components)
│   ├── chapters/                     # Context Engineering modules
│   ├── agent-observability/          # Observability modules
│   ├── llm-evals/                    # Evals modules
│   ├── agentic-rag/                  # RAG modules
│   ├── multi-agent/                  # Multi-Agent modules
│   └── tool-use-mcp/                # Tool Use modules
└── lib/
    ├── academies.ts                  # Academy registry (decoupled content layer)
    ├── data.ts                       # Content data (swappable per enterprise)
    ├── playground-data.ts            # Playground types & scoring logic
    └── scenarios/                    # Scenario data (5 context scenarios, 3 for each other academy)
```

### Content Layer

Most code examples, anti-patterns, checklists and scenarios live in TypeScript data files under `src/lib/`. Lesson components read from these files, so the examples can be swapped for domain-specific ones while keeping the same UI. Generating them from a codebase is the unbuilt enterprise idea above; some lesson text still lives in the components.

```typescript
// Generic (open source)
{ title: "RAG Context Selection", bad: { code: "// Dump everything..." } }

// Enterprise idea (not built)
{ title: "RAG for Acme's Knowledge Base", bad: { code: "// How Acme's bot retrieves..." } }
```

## Contributing

PRs welcome. This is an open-source project — contributions to modules, playgrounds, or the enterprise design are all valued.

## License

[MIT](LICENSE)
