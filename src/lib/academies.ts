import { chapters as contextChapters } from "./data";
import { chapters as observabilityChapters } from "./agent-observability-data";
import { chapters as evalChapters } from "./llm-evals-data";
import { ragChapters } from "./agentic-rag-data";
import { multiAgentChapters } from "./multi-agent-data";
import { chapters as toolUseChapters } from "./tool-use-mcp-data";

export interface AcademyModule {
  id: string;
  number: number;
  title: string;
  subtitle: string;
}

export interface Academy {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  modules: AcademyModule[];
  hasPlayground: boolean;
  status: "live" | "coming-soon";
}

// Module lists come from the chapter data each academy page renders, so counts cannot drift.
const toModules = (chapters: AcademyModule[]): AcademyModule[] =>
  chapters.map(({ id, number, title, subtitle }) => ({ id, number, title, subtitle }));

export const academies: Academy[] = [
  {
    slug: "context-engineering-academy",
    title: "Context Engineering Academy",
    shortTitle: "Context Engineering",
    tagline: "Fill the context window with the right information",
    description:
      "Master the art and science of filling the context window with just the right information. 11 chapters covering fundamentals, strategies, techniques, anti-patterns, and production best practices — with interactive code examples.",
    icon: "brain",
    color: "chart-1",
    modules: toModules(contextChapters),
    hasPlayground: true,
    status: "live",
  },
  {
    slug: "agent-observability-academy",
    title: "Agent Observability Academy",
    shortTitle: "Agent Observability",
    tagline: "You can't fix what you can't see",
    description:
      "Learn how to trace, debug, and monitor AI agents in production. From structured logging to real-time dashboards — understand every step your agent takes.",
    icon: "eye",
    color: "chart-2",
    modules: toModules(observabilityChapters),
    hasPlayground: true,
    status: "live",
  },
  {
    slug: "llm-evals-academy",
    title: "LLM Evals Academy",
    shortTitle: "LLM Evals",
    tagline: "Ship with confidence",
    description:
      "Build evaluation systems that catch regressions before your users do. From simple assertions to complex rubric-based scoring — evaluate LLM outputs systematically.",
    icon: "clipboard-check",
    color: "chart-3",
    modules: toModules(evalChapters),
    hasPlayground: true,
    status: "live",
  },
  {
    slug: "agentic-rag-academy",
    title: "Agentic RAG Academy",
    shortTitle: "Agentic RAG",
    tagline: "Everyone builds RAG, most do it wrong",
    description:
      "Go beyond naive RAG. Learn agentic retrieval patterns — query planning, multi-step reasoning, self-correcting retrieval, and production-grade RAG architectures.",
    icon: "database",
    color: "chart-4",
    modules: toModules(ragChapters),
    hasPlayground: true,
    status: "live",
  },
  {
    slug: "multi-agent-orchestration-academy",
    title: "Multi-Agent Orchestration Academy",
    shortTitle: "Multi-Agent Orchestration",
    tagline: "From single agents to agent teams",
    description:
      "Design, build, and orchestrate teams of specialized AI agents. 12 chapters covering orchestration patterns, communication, shared state, task decomposition, error handling, frameworks, and production deployment — with interactive code examples.",
    icon: "network",
    color: "chart-5",
    modules: toModules(multiAgentChapters),
    hasPlayground: true,
    status: "live",
  },
  {
    slug: "tool-use-mcp-academy",
    title: "Tool Use & MCP Academy",
    shortTitle: "Tool Use & MCP",
    tagline: "Agents are only as good as their tools",
    description:
      "Master tool design for AI agents and the Model Context Protocol (MCP). 12 chapters covering fundamentals, MCP servers, tool selection, security, and production patterns — with interactive code examples.",
    icon: "wrench",
    color: "chart-1",
    modules: toModules(toolUseChapters),
    hasPlayground: true,
    status: "live",
  },
];

export function getAcademy(slug: string): Academy | undefined {
  return academies.find((a) => a.slug === slug);
}
