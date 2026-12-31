import type {
  AnswerPage,
  BestGuide,
  Category,
  ComparisonPage,
  ToolEntry,
} from "@/types/directory";
import { STEM_LITERATURE_TOOLS } from "./tools/stem-literature";
import { STEM_WRITING_TOOLS } from "./tools/stem-writing";
import { STEM_LATEX_CITATION_TOOLS } from "./tools/stem-latex-citation";
import { DEV_CODING_TOOLS } from "./tools/dev-coding";
import { DEV_MCP_AGENTS_TOOLS } from "./tools/dev-mcp-agents";
import { DEV_INFRA_AUTOMATION_TOOLS } from "./tools/dev-infra-automation";
import { MAKER_WAVE5_TOOLS } from "./tools/maker-wave5";
import { COMPARISONS as RAW_COMPARISONS } from "./comparisons";
import { COMPARISONS_WAVE2 } from "./comparisons-wave2";
import { ANSWERS as RAW_ANSWERS } from "./answers";
import { ANSWERS_WAVE2 } from "./answers-wave2";
import { BEST_GUIDES as RAW_BEST_GUIDES } from "./best-guides";

export const TOOLS: ToolEntry[] = [
  ...STEM_LITERATURE_TOOLS,
  ...STEM_WRITING_TOOLS,
  ...STEM_LATEX_CITATION_TOOLS,
  ...DEV_CODING_TOOLS,
  ...DEV_MCP_AGENTS_TOOLS,
  ...DEV_INFRA_AUTOMATION_TOOLS,
  ...MAKER_WAVE5_TOOLS,
];

export const COMPARISONS: ComparisonPage[] = [
  ...RAW_COMPARISONS,
  ...COMPARISONS_WAVE2,
];
export const ANSWERS: AnswerPage[] = [
  ...RAW_ANSWERS,
  ...ANSWERS_WAVE2,
];
export const BEST_GUIDES: BestGuide[] = RAW_BEST_GUIDES;

export const ALL_CATEGORIES: Category[] = [
  "Literature Search & Synthesis",
  "Academic & STEM Writing",
  "LaTeX, Math & PDF Extraction",
  "Reference & Citation Management",
  "Research Integrity & Detection",
  "STEM Data, Notes & Compute",
  "AI Coding Agents & IDEs",
  "MCP Servers & Agent Tooling",
  "App Builders & UI Generators",
  "Web Scraping & Workflow Automation",
  "LLM APIs, Search & Voice",
  "Developer Infra & Docs",
];

const TOOL_BY_SLUG = new Map<string, ToolEntry>(
  TOOLS.map((tool) => [tool.slug, tool]),
);

const COMPARISON_BY_SLUG = new Map<string, ComparisonPage>(
  COMPARISONS.map((comparison) => [comparison.slug, comparison]),
);

const ANSWER_BY_SLUG = new Map<string, AnswerPage>(
  ANSWERS.map((answer) => [answer.slug, answer]),
);

const BEST_GUIDE_BY_SLUG = new Map<string, BestGuide>(
  BEST_GUIDES.map((guide) => [guide.slug, guide]),
);

export function getToolBySlug(slug: string): ToolEntry | undefined {
  return TOOL_BY_SLUG.get(slug);
}

export function getComparisonBySlug(slug: string): ComparisonPage | undefined {
  return COMPARISON_BY_SLUG.get(slug);
}

export function getAnswerBySlug(slug: string): AnswerPage | undefined {
  return ANSWER_BY_SLUG.get(slug);
}

export function getBestGuideBySlug(slug: string): BestGuide | undefined {
  return BEST_GUIDE_BY_SLUG.get(slug);
}

export function getRelatedTools(tool: ToolEntry, limit = 4): ToolEntry[] {
  const sameCategory = TOOLS.filter(
    (candidate) => candidate.category === tool.category,
  );
  const index = sameCategory.findIndex((candidate) => candidate.slug === tool.slug);
  const neighbors: ToolEntry[] = [];

  if (sameCategory.length > 1 && index >= 0) {
    const next = sameCategory[(index + 1) % sameCategory.length];
    const prev =
      sameCategory[(index - 1 + sameCategory.length) % sameCategory.length];
    if (next.slug !== tool.slug) neighbors.push(next);
    if (prev.slug !== tool.slug && prev.slug !== next.slug) neighbors.push(prev);
  }

  const neighborSlugs = new Set(neighbors.map((candidate) => candidate.slug));
  const scored = sameCategory
    .filter(
      (candidate) =>
        candidate.slug !== tool.slug && !neighborSlugs.has(candidate.slug),
    )
    .sort((a, b) => (b.testedScore ?? -1) - (a.testedScore ?? -1));

  if (neighbors.length + scored.length >= limit) {
    return [...neighbors, ...scored].slice(0, limit);
  }

  const samePillar = TOOLS.filter(
    (candidate) =>
      candidate.slug !== tool.slug &&
      candidate.category !== tool.category &&
      candidate.pillar === tool.pillar,
  ).sort((a, b) => (b.testedScore ?? -1) - (a.testedScore ?? -1));

  return [...neighbors, ...scored, ...samePillar].slice(0, limit);
}

export function getComparisonsForTool(slug: string): ComparisonPage[] {
  return COMPARISONS.filter(
    (comparison) =>
      comparison.toolASlug === slug || comparison.toolBSlug === slug,
  );
}
