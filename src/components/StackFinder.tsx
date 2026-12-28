"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Link2,
  Cpu,
  FileCode2,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wrench,
} from "lucide-react";
import { SITE } from "@/config/site";
import {
  CapabilityPill,
  DeploymentBadge,
  FeaturedBadge,
  PillarBadge,
  PricingBadge,
  ScoreBadge,
} from "@/components/Badges";
import type {
  BestGuide,
  Category,
  ComparisonPage,
  ToolEntry,
} from "@/types/directory";

type WorkflowOption =
  | "latex-writing"
  | "literature-citation"
  | "coding-mcp"
  | "local-privacy";

type BudgetOption =
  | "free-oss"
  | "freemium-student"
  | "pro-lab"
  | "strict-local";

type RequirementKey =
  | "latex"
  | "citation"
  | "mcp"
  | "pdf-ocr"
  | "automation";

interface StackFinderProps {
  tools: ToolEntry[];
  bestGuides: BestGuide[];
  comparisons: ComparisonPage[];
}

const WORKFLOW_OPTIONS: Array<{
  id: WorkflowOption;
  label: string;
  description: string;
  pillar: "stem" | "developer" | "hybrid";
}> = [
  {
    id: "latex-writing",
    label: "LaTeX & Paper Writing",
    description:
      "Drafting IEEE, NeurIPS, or journal manuscripts, equations, and figures.",
    pillar: "stem",
  },
  {
    id: "literature-citation",
    label: "Literature Review & Citation",
    description:
      "Paper discovery, synthesis tables, Zotero libraries, and DOI verification.",
    pillar: "stem",
  },
  {
    id: "coding-mcp",
    label: "AI Coding & MCP Agents",
    description:
      "Repo-wide agentic coding, MCP tool servers, and automated dev pipelines.",
    pillar: "developer",
  },
  {
    id: "local-privacy",
    label: "Local & Privacy-First Lab",
    description:
      "Zero-upload offline manuscripts, local models, and air-gapped workflows.",
    pillar: "hybrid",
  },
];

const BUDGET_OPTIONS: Array<{
  id: BudgetOption;
  label: string;
  description: string;
}> = [
  {
    id: "free-oss",
    label: "Free / Open-Source First",
    description: "Prioritize MIT/GPL/Apache tools and generous $0 tiers.",
  },
  {
    id: "freemium-student",
    label: "Freemium / Student",
    description: "Strong free tiers plus affordable student or one-time upgrades.",
  },
  {
    id: "pro-lab",
    label: "Pro Lab / Team",
    description: "Best-in-class accuracy and collaboration regardless of price.",
  },
  {
    id: "strict-local",
    label: "Strict Local / Zero-Upload",
    description: "Local or hybrid-local execution with no cloud manuscript uploads.",
  },
];

const REQUIREMENT_CHIPS: Array<{
  id: RequirementKey;
  label: string;
}> = [
  { id: "latex", label: "LaTeX / BibTeX" },
  { id: "citation", label: "Citation Verification" },
  { id: "mcp", label: "MCP Support" },
  { id: "pdf-ocr", label: "PDF & Math OCR" },
  { id: "automation", label: "Workflow Automation" },
];

const WORKFLOW_PRIMARY_CATEGORIES: Record<WorkflowOption, Category[]> = {
  "latex-writing": [
    "LaTeX, Math & PDF Extraction",
    "Academic & STEM Writing",
    "STEM Data, Notes & Compute",
  ],
  "literature-citation": [
    "Literature Search & Synthesis",
    "Reference & Citation Management",
    "Research Integrity & Detection",
  ],
  "coding-mcp": [
    "AI Coding Agents & IDEs",
    "MCP Servers & Agent Tooling",
    "Developer Infra & Docs",
  ],
  "local-privacy": [
    "STEM Data, Notes & Compute",
    "LaTeX, Math & PDF Extraction",
    "Reference & Citation Management",
    "AI Coding Agents & IDEs",
  ],
};

const MAKER_SLUGS = [
  "citeguard",
  "texclip",
  "citecheck-bibtex",
  "latex-preflight",
  "booktabs-studio",
  "complete-academic-publishing-bundle",
  "worktree-workbench",
  "sheet-bench",
] as const;

/** Maker tools that only surface for workflows where they genuinely fit. */
function isMakerRelevant(
  slug: string,
  workflow: WorkflowOption,
  requirements: RequirementKey[],
): boolean {
  switch (slug) {
    case "booktabs-studio":
      return workflow === "latex-writing" || requirements.includes("latex");
    case "complete-academic-publishing-bundle":
      return (
        workflow === "latex-writing" || workflow === "literature-citation"
      );
    case "worktree-workbench":
      return workflow === "coding-mcp";
    case "sheet-bench":
      return workflow === "coding-mcp" || workflow === "local-privacy";
    default:
      return true;
  }
}

const OCR_TOOL_HINTS = [
  "mathpix",
  "mineru",
  "marker",
  "nougat",
  "docling",
  "pdf",
  "ocr",
  "texclip",
];

function isOcrRelevant(tool: ToolEntry): boolean {
  const haystack =
    `${tool.slug} ${tool.name} ${tool.tagline} ${tool.category}`.toLowerCase();
  return (
    tool.category === "LaTeX, Math & PDF Extraction" ||
    OCR_TOOL_HINTS.some((kw) => haystack.includes(kw))
  );
}

function isAutomationOrMcpTool(tool: ToolEntry): boolean {
  return (
    tool.mcpSupport.supported ||
    tool.category === "MCP Servers & Agent Tooling" ||
    tool.category === "Web Scraping & Workflow Automation"
  );
}

function scoreTool(
  tool: ToolEntry,
  workflow: WorkflowOption,
  budget: BudgetOption,
  requirements: RequirementKey[],
): number {
  let score = (tool.testedScore ?? 0) * 10;

  // Exclude maker products from core/companion slots so they appear cleanly in their dedicated disclosed pairing section
  if (tool.isMakerProduct) {
    score -= 40;
  }

  // Workflow & category alignment
  const primaryCats = WORKFLOW_PRIMARY_CATEGORIES[workflow];
  const catIndex = primaryCats.indexOf(tool.category);
  if (catIndex === 0) {
    score += 36;
  } else if (catIndex === 1) {
    score += 24;
  } else if (catIndex >= 2) {
    score += 14;
  }

  if (workflow === "latex-writing" || workflow === "literature-citation") {
    score += tool.pillar === "stem" ? 18 : -20;
  } else if (workflow === "coding-mcp") {
    score += tool.pillar === "developer" ? 20 : -22;
  } else if (workflow === "local-privacy") {
    if (tool.deployment === "Local") score += 32;
    else if (tool.deployment === "Hybrid") score += 12;
    else score -= 35;
  }

  // Budget & privacy weighting
  if (budget === "free-oss") {
    if (tool.pricingModel === "Open Source") score += 26;
    else if (tool.pricingModel === "Free") score += 24;
    else if (tool.pricingModel === "Freemium") score += 6;
    else score -= 24;
  } else if (budget === "freemium-student") {
    if (tool.pricingModel === "Freemium") score += 16;
    else if (tool.pricingModel === "Free" || tool.pricingModel === "Open Source")
      score += 14;
    else score -= 8;
  } else if (budget === "pro-lab") {
    if ((tool.testedScore ?? 0) >= 9.0) score += 12;
  } else if (budget === "strict-local") {
    if (tool.deployment === "Local") score += 40;
    else if (tool.deployment === "Hybrid") score += 10;
    else score -= 50;
  }

  // Technical requirement chips
  if (requirements.includes("latex")) {
    score += tool.latexSupport.supported ? 20 : -8;
  }
  if (requirements.includes("citation")) {
    score += tool.citationSupport.supported ? 20 : -8;
  }
  if (requirements.includes("mcp")) {
    score += tool.mcpSupport.supported ? 22 : -6;
  }
  if (requirements.includes("pdf-ocr")) {
    score += isOcrRelevant(tool) ? 20 : 0;
  }
  if (requirements.includes("automation")) {
    score += isAutomationOrMcpTool(tool) ? 16 : 0;
  }

  return score;
}


const WORKFLOW_TO_PARAM: Record<WorkflowOption, string> = {
  "latex-writing": "latex",
  "literature-citation": "literature",
  "coding-mcp": "coding",
  "local-privacy": "local",
};
const BUDGET_TO_PARAM: Record<BudgetOption, string> = {
  "free-oss": "free",
  "freemium-student": "freemium",
  "pro-lab": "pro",
  "strict-local": "local",
};
const REQUIREMENT_TO_PARAM: Record<RequirementKey, string> = {
  latex: "latex",
  citation: "citation",
  mcp: "mcp",
  "pdf-ocr": "pdf",
  automation: "automation",
};
const REQUIREMENT_ORDER: RequirementKey[] = [
  "latex",
  "citation",
  "mcp",
  "pdf-ocr",
  "automation",
];

function parseWorkflow(value: string | null): WorkflowOption | null {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  const entry = (Object.keys(WORKFLOW_TO_PARAM) as WorkflowOption[]).find(
    (key) => key === v || WORKFLOW_TO_PARAM[key] === v,
  );
  return entry ?? null;
}

function parseBudget(value: string | null): BudgetOption | null {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  const entry = (Object.keys(BUDGET_TO_PARAM) as BudgetOption[]).find(
    (key) => key === v || BUDGET_TO_PARAM[key] === v,
  );
  return entry ?? null;
}

function parseRequirements(value: string | null): RequirementKey[] | null {
  if (value === null) return null;
  const tokens = value
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  const parsed = REQUIREMENT_ORDER.filter((key) =>
    tokens.some(
      (t) =>
        t === key ||
        REQUIREMENT_TO_PARAM[key] === t ||
        (key === "pdf-ocr" && (t === "ocr" || t === "pdf-ocr")),
    ),
  );
  return parsed;
}

export function buildStackShareQuery(
  workflow: WorkflowOption,
  budget: BudgetOption,
  requirements: RequirementKey[],
): string {
  const params = new URLSearchParams();
  params.set("w", WORKFLOW_TO_PARAM[workflow]);
  params.set("b", BUDGET_TO_PARAM[budget]);
  params.set(
    "r",
    REQUIREMENT_ORDER.filter((key) => requirements.includes(key))
      .map((key) => REQUIREMENT_TO_PARAM[key])
      .join(","),
  );
  return params.toString().replace(/%2C/g, ",");
}

export function StackFinder({
  tools,
  bestGuides,
  comparisons,
}: StackFinderProps) {
  const [workflow, setWorkflow] = useState<WorkflowOption>("latex-writing");
  const [budget, setBudget] = useState<BudgetOption>("freemium-student");
  const [requirements, setRequirements] = useState<RequirementKey[]>([
    "latex",
    "citation",
  ]);
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const searchParams = useSearchParams();
  const [urlReady, setUrlReady] = useState(false);

  // Hydrate from shareable URL params (?w=...&b=...&r=...) once on mount.
  useEffect(() => {
    const w = parseWorkflow(searchParams.get("w") ?? searchParams.get("workflow"));
    const b = parseBudget(searchParams.get("b") ?? searchParams.get("budget"));
    const r = parseRequirements(searchParams.get("r") ?? searchParams.get("reqs"));
    if (w) setWorkflow(w);
    if (b) setBudget(b);
    if (r) setRequirements(r);
    setUrlReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the browser URL in sync so it is always shareable.
  useEffect(() => {
    if (!urlReady || typeof window === "undefined") return;
    const query = buildStackShareQuery(workflow, budget, requirements);
    const next = `${window.location.pathname}?${query}`;
    if (`${window.location.pathname}${window.location.search}` !== next) {
      window.history.replaceState(window.history.state, "", next);
    }
  }, [workflow, budget, requirements, urlReady]);

  const shareUrl = `${SITE.url}/stack-finder?${buildStackShareQuery(
    workflow,
    budget,
    requirements,
  )}`;

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
  };

  const handleCopyShareLink = async () => {
    await copyToClipboard(shareUrl);
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2000);
  };

  const toggleRequirement = (key: RequirementKey) => {
    setRequirements((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  const stack = useMemo(() => {
    const nonMakerTools = tools.filter((t) => !t.isMakerProduct);
    const ranked = [...nonMakerTools]
      .map((tool) => ({
        tool,
        score: scoreTool(tool, workflow, budget, requirements),
      }))
      .sort((a, b) => b.score - a.score);

    const coreTool = ranked[0]?.tool ?? tools[0];
    const usedSlugs = new Set<string>(coreTool ? [coreTool.slug] : []);

    // Companion Utilities (2–3 complementary tools from distinct categories where possible)
    const companions: ToolEntry[] = [];
    const usedCategories = new Set<Category>(
      coreTool ? [coreTool.category] : [],
    );

    // First pass: prefer distinct categories for complementary coverage
    for (const entry of ranked) {
      if (companions.length >= 3) break;
      if (usedSlugs.has(entry.tool.slug)) continue;
      if (
        entry.tool.category === "MCP Servers & Agent Tooling" ||
        entry.tool.category === "Web Scraping & Workflow Automation"
      ) {
        continue;
      }
      if (!usedCategories.has(entry.tool.category)) {
        companions.push(entry.tool);
        usedSlugs.add(entry.tool.slug);
        usedCategories.add(entry.tool.category);
      }
    }

    // Second pass: fill up to 3 companions if needed
    for (const entry of ranked) {
      if (companions.length >= 3) break;
      if (usedSlugs.has(entry.tool.slug)) continue;
      companions.push(entry.tool);
      usedSlugs.add(entry.tool.slug);
    }

    // Workflow Automation / MCP Layer (1–2 matching MCP / automation tools)
    const automationCandidates = nonMakerTools
      .filter((t) => !usedSlugs.has(t.slug) && isAutomationOrMcpTool(t))
      .map((tool) => {
        let s = (tool.testedScore ?? 0) * 10;
        if (tool.mcpSupport.supported) s += 20;
        if (requirements.includes("mcp") && tool.mcpSupport.supported) s += 15;
        if (
          requirements.includes("automation") &&
          tool.category === "Web Scraping & Workflow Automation"
        ) {
          s += 18;
        }
        if (
          workflow === "coding-mcp" &&
          tool.category === "MCP Servers & Agent Tooling"
        ) {
          s += 16;
        }
        if (budget === "strict-local" || workflow === "local-privacy") {
          if (tool.deployment === "Local") s += 30;
          else if (tool.deployment === "Hybrid") s += 12;
          else s -= 20;
        } else if (budget === "free-oss") {
          if (
            tool.pricingModel === "Open Source" ||
            tool.pricingModel === "Free"
          ) {
            s += 20;
          }
        }
        return { tool, score: s };
      })
      .sort((a, b) => b.score - a.score);

    const automationLayer = automationCandidates
      .slice(0, 2)
      .map((item) => item.tool);

    // LabBench Maker Companion Pairing
    const showMakerPairing =
      workflow === "latex-writing" ||
      workflow === "literature-citation" ||
      workflow === "local-privacy" ||
      workflow === "coding-mcp" ||
      requirements.includes("latex") ||
      requirements.includes("citation") ||
      requirements.includes("pdf-ocr");

    const makerTools = showMakerPairing
      ? MAKER_SLUGS.filter((slug) => isMakerRelevant(slug, workflow, requirements))
          .map((slug) => tools.find((t) => t.slug === slug))
          .filter((t): t is ToolEntry => Boolean(t))
          .sort((a, b) => {
            const scoreMaker = (t: ToolEntry) => {
              let s = t.testedScore ?? 0;
              if (
                requirements.includes("citation") &&
                (t.slug === "citeguard" || t.slug === "citecheck-bibtex")
              ) {
                s += 3;
              }
              if (
                (requirements.includes("latex") ||
                  requirements.includes("pdf-ocr")) &&
                (t.slug === "texclip" || t.slug === "latex-preflight")
              ) {
                s += 3;
              }
              if (
                workflow === "literature-citation" &&
                (t.slug === "citeguard" || t.slug === "citecheck-bibtex")
              ) {
                s += 2;
              }
              if (
                workflow === "latex-writing" &&
                (t.slug === "latex-preflight" || t.slug === "texclip")
              ) {
                s += 2;
              }
              if (
                (workflow === "latex-writing" || requirements.includes("latex")) &&
                t.slug === "booktabs-studio"
              ) {
                s += 2;
              }
              if (
                workflow === "coding-mcp" &&
                (t.slug === "worktree-workbench" || t.slug === "sheet-bench")
              ) {
                s += 4;
              }
              return s;
            };
            return scoreMaker(b) - scoreMaker(a);
          })
      : [];

    // Recommended tool slugs set for matching guides & comparisons
    const allRecommendedSlugs = new Set<string>([
      ...(coreTool ? [coreTool.slug] : []),
      ...companions.map((t) => t.slug),
      ...automationLayer.map((t) => t.slug),
      ...makerTools.map((t) => t.slug),
    ]);

    const targetPillar =
      workflow === "coding-mcp"
        ? "developer"
        : workflow === "local-privacy"
          ? null
          : "stem";

    const matchingGuides = [...bestGuides]
      .map((guide) => {
        let s = 0;
        if (targetPillar && guide.pillar === targetPillar) s += 10;
        for (const pick of guide.picks) {
          if (allRecommendedSlugs.has(pick.toolSlug)) s += 8;
        }
        const text = `${guide.title} ${guide.categoryLabel}`.toLowerCase();
        if (requirements.includes("latex") && text.includes("latex")) s += 6;
        if (requirements.includes("citation") && text.includes("citation"))
          s += 6;
        if (requirements.includes("mcp") && text.includes("mcp")) s += 6;
        if (
          requirements.includes("pdf-ocr") &&
          (text.includes("pdf") || text.includes("ocr"))
        ) {
          s += 6;
        }
        if (
          requirements.includes("automation") &&
          (text.includes("automation") || text.includes("workflow"))
        ) {
          s += 6;
        }
        return { guide, score: s };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((item) => item.guide);

    const matchingComparisons = [...comparisons]
      .map((comp) => {
        let s = 0;
        if (targetPillar && comp.pillar === targetPillar) s += 6;
        if (allRecommendedSlugs.has(comp.toolASlug)) s += 12;
        if (allRecommendedSlugs.has(comp.toolBSlug)) s += 12;
        return { comp, score: s };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((item) => item.comp);

    return {
      coreTool,
      companions,
      automationLayer,
      makerTools,
      matchingGuides,
      matchingComparisons,
    };
  }, [tools, bestGuides, comparisons, workflow, budget, requirements]);

  const activeWorkflowMeta = WORKFLOW_OPTIONS.find((w) => w.id === workflow);
  const activeBudgetMeta = BUDGET_OPTIONS.find((b) => b.id === budget);
  const activeReqLabels = REQUIREMENT_CHIPS.filter((r) =>
    requirements.includes(r.id),
  ).map((r) => r.label);

  const buildMarkdownSummary = () => {
    const lines: string[] = [
      `# Recommended AI Research & Dev Stack (${SITE.name})`,
      "",
      `- **Primary Workflow:** ${activeWorkflowMeta?.label ?? workflow}`,
      `- **Budget & Privacy:** ${activeBudgetMeta?.label ?? budget}`,
      `- **Technical Requirements:** ${activeReqLabels.length > 0 ? activeReqLabels.join(", ") : "None specified"}`,
      "",
    ];

    if (stack.coreTool) {
      lines.push("## 1. Core Primary Tool");
      lines.push(
        `- **${stack.coreTool.name}** (${typeof stack.coreTool.testedScore === "number" ? `${stack.coreTool.testedScore.toFixed(1)}/10 · ` : ""}${stack.coreTool.pricingModel} · ${stack.coreTool.deployment}) — ${stack.coreTool.tagline}`,
      );
      lines.push(`  Review: ${SITE.url}/tools/${stack.coreTool.slug}`);
      lines.push("");
    }

    if (stack.companions.length > 0) {
      lines.push("## 2. Companion Utilities");
      for (const tool of stack.companions) {
        lines.push(
          `- **${tool.name}** (${typeof tool.testedScore === "number" ? `${tool.testedScore.toFixed(1)}/10 · ` : ""}${tool.pricingModel} · ${tool.deployment}) — ${tool.tagline} (${SITE.url}/tools/${tool.slug})`,
        );
      }
      lines.push("");
    }

    if (stack.automationLayer.length > 0) {
      lines.push("## 3. Workflow Automation / MCP Layer");
      for (const tool of stack.automationLayer) {
        lines.push(
          `- **${tool.name}** (${typeof tool.testedScore === "number" ? `${tool.testedScore.toFixed(1)}/10 · ` : ""}${tool.pricingModel} · ${tool.deployment}) — ${tool.tagline} (${SITE.url}/tools/${tool.slug})`,
        );
      }
      lines.push("");
    }

    if (stack.makerTools.length > 0) {
      lines.push("## 4. LabBench Maker Companion Pairing (Disclosed)");
      for (const tool of stack.makerTools) {
        lines.push(
          `- **${tool.name}** (${typeof tool.testedScore === "number" ? `${tool.testedScore.toFixed(1)}/10 · ` : ""}${tool.startingPrice}) — ${tool.tagline} (${SITE.url}/tools/${tool.slug})`,
        );
      }
      lines.push("");
    }

    lines.push(`Generated via ${SITE.url}/stack-finder`);
    return lines.join("\n");
  };

  const handleCopyMarkdown = async () => {
    const markdown = buildMarkdownSummary();
    try {
      await navigator.clipboard.writeText(markdown);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = markdown;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* 3-Step Interactive Configurator */}
      <section
        aria-label="Stack Finder Configuration"
        className="rounded-lg border border-surface-200 bg-white p-6 shadow-sm sm:p-8"
      >
        {/* Step 1: Primary Workflow */}
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-ink-950 font-mono text-xs font-semibold text-white">
              1
            </span>
            <h2 className="text-base font-semibold tracking-tight text-ink-950">
              Primary Workflow
            </h2>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {WORKFLOW_OPTIONS.map((opt) => {
              const selected = workflow === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWorkflow(opt.id)}
                  aria-pressed={selected}
                  className={`flex flex-col items-start rounded-lg border p-4 text-left transition-all ${
                    selected
                      ? "border-indigo-600 bg-indigo-50/60 ring-1 ring-indigo-600"
                      : "border-surface-200 bg-white hover:border-ink-950/35 hover:bg-surface-50"
                  }`}
                >
                  <span
                    className={`text-sm font-semibold ${
                      selected ? "text-indigo-900" : "text-ink-950"
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-ink-700">
                    {opt.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Budget & Privacy */}
        <div className="mt-7 border-t border-surface-200 pt-6">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-ink-950 font-mono text-xs font-semibold text-white">
              2
            </span>
            <h2 className="text-base font-semibold tracking-tight text-ink-950">
              Budget &amp; Privacy
            </h2>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BUDGET_OPTIONS.map((opt) => {
              const selected = budget === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBudget(opt.id)}
                  aria-pressed={selected}
                  className={`flex flex-col items-start rounded-lg border p-3.5 text-left transition-all ${
                    selected
                      ? "border-emerald-600 bg-emerald-50/60 ring-1 ring-emerald-600"
                      : "border-surface-200 bg-white hover:border-ink-950/35 hover:bg-surface-50"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold ${
                      selected ? "text-emerald-900" : "text-ink-950"
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span className="mt-1 text-[11px] leading-relaxed text-ink-700">
                    {opt.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Technical Requirements */}
        <div className="mt-7 border-t border-surface-200 pt-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-ink-950 font-mono text-xs font-semibold text-white">
                3
              </span>
              <h2 className="text-base font-semibold tracking-tight text-ink-950">
                Technical Requirements
              </h2>
            </div>
            <span className="font-mono text-[11px] text-ink-500">
              Multi-select
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {REQUIREMENT_CHIPS.map((chip) => {
              const active = requirements.includes(chip.id);
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => toggleRequirement(chip.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    active
                      ? "border-ink-950 bg-ink-950 text-white"
                      : "border-surface-200 bg-surface-50 text-ink-700 hover:border-ink-950/40 hover:bg-white"
                  }`}
                >
                  {active ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  ) : null}
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recommended Stack Output */}
      <section aria-labelledby="recommended-stack-heading" className="space-y-6">
        <div className="flex flex-col justify-between gap-4 border-b border-surface-200 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
              Live Specification Match
            </p>
            <h2
              id="recommended-stack-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-ink-950"
            >
              Your Recommended Stack
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex items-center gap-2 rounded-md border border-emerald-700 bg-emerald-600 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            {linkCopied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Shareable Stack Link</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex items-center gap-2 self-start rounded-md border border-ink-950 bg-ink-950 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-indigo-600 sm:self-auto"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Markdown Stack</span>
              </>
            )}
          </button>
          </div>
        </div>

        {/* 1. Core Primary Tool */}
        {stack.coreTool ? (
          <div className="rounded-lg border-l-4 border-emerald-600 border-y border-r border-y-surface-200 border-r-surface-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                  <Cpu className="h-3 w-3" aria-hidden="true" />
                  Core Primary Tool
                </span>
                <PillarBadge pillar={stack.coreTool.pillar} />
                <span className="font-mono text-xs text-ink-500">
                  {stack.coreTool.category}
                </span>
              </div>
              <ScoreBadge score={stack.coreTool.testedScore} size="md" />
            </div>

            <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="max-w-2xl">
                <h3 className="text-xl font-semibold tracking-tight text-ink-950">
                  <Link
                    href={`/tools/${stack.coreTool.slug}`}
                    className="hover:text-indigo-600 hover:underline"
                  >
                    {stack.coreTool.name}
                  </Link>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                  {stack.coreTool.tagline}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-700">
                  <span className="font-mono font-semibold text-ink-950">
                    Best for:{" "}
                  </span>
                  {stack.coreTool.bestFor}
                </p>
              </div>

              <Link
                href={`/tools/${stack.coreTool.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-surface-200 bg-surface-50 px-3.5 py-2 font-mono text-xs font-semibold text-ink-950 transition-colors hover:border-indigo-400 hover:bg-white hover:text-indigo-600"
              >
                Full Review
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-surface-200/80 pt-4">
              <PricingBadge
                pricingModel={stack.coreTool.pricingModel}
                startingPrice={stack.coreTool.startingPrice}
              />
              <DeploymentBadge deployment={stack.coreTool.deployment} />
              <CapabilityPill
                label="LaTeX"
                supported={stack.coreTool.latexSupport.supported}
                note={stack.coreTool.latexSupport.note}
              />
              <CapabilityPill
                label="Citation"
                supported={stack.coreTool.citationSupport.supported}
                note={stack.coreTool.citationSupport.note}
              />
              <CapabilityPill
                label="MCP"
                supported={stack.coreTool.mcpSupport.supported}
                note={stack.coreTool.mcpSupport.note}
              />
            </div>
          </div>
        ) : null}

        {/* 2. Companion Utilities */}
        {stack.companions.length > 0 ? (
          <div>
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-ink-700">
              <Wrench className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              Companion Utilities ({stack.companions.length})
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
              {stack.companions.map((tool) => (
                <div
                  key={tool.slug}
                  className="flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                          {tool.category}
                        </p>
                        <h4 className="mt-0.5 text-base font-semibold text-ink-950">
                          <Link
                            href={`/tools/${tool.slug}`}
                            className="hover:text-indigo-600 hover:underline"
                          >
                            {tool.name}
                          </Link>
                        </h4>
                      </div>
                      <ScoreBadge score={tool.testedScore} />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-700">
                      {tool.tagline}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <PricingBadge pricingModel={tool.pricingModel} />
                      <DeploymentBadge deployment={tool.deployment} />
                    </div>
                  </div>
                  <div className="mt-4 border-t border-surface-200/80 pt-3">
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                    >
                      Inspect specs
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* 3. Workflow Automation / MCP Layer */}
        {stack.automationLayer.length > 0 ? (
          <div>
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-ink-700">
              <Layers className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              Workflow Automation &amp; MCP Layer ({stack.automationLayer.length})
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              {stack.automationLayer.map((tool) => (
                <div
                  key={tool.slug}
                  className="flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                          {tool.category}
                        </p>
                        <h4 className="mt-0.5 text-base font-semibold text-ink-950">
                          <Link
                            href={`/tools/${tool.slug}`}
                            className="hover:text-indigo-600 hover:underline"
                          >
                            {tool.name}
                          </Link>
                        </h4>
                      </div>
                      <ScoreBadge score={tool.testedScore} />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink-700">
                      {tool.tagline}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <PricingBadge
                        pricingModel={tool.pricingModel}
                        startingPrice={tool.startingPrice}
                      />
                      <DeploymentBadge deployment={tool.deployment} />
                      <CapabilityPill
                        label="MCP"
                        supported={tool.mcpSupport.supported}
                        note={tool.mcpSupport.note}
                      />
                    </div>
                  </div>
                  <div className="mt-4 border-t border-surface-200/80 pt-3">
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                    >
                      Inspect MCP &amp; automation specs
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* 4. LabBench Maker Companion Pairing (Disclosed) */}
        {stack.makerTools.length > 0 ? (
          <aside
            aria-label="LabBench Maker Companion Pairing"
            className="rounded-lg border border-indigo-200/90 bg-indigo-50/40 p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <FeaturedBadge label="Maker Pairing · Disclosed" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-900">
                  LabBench Ecosystem Utilities
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                <a
                  href="https://citeflow-web-hub.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-900"
                >
                  CiteFlow Hub
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://draftledger.store/tools"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-900"
                >
                  DraftLedger Tools
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-ink-700">
              <strong className="font-semibold text-ink-950">
                Maker Disclosure:{" "}
              </strong>
              CiteGuard, TeXClip, CiteCheck for BibTeX, LaTeX Preflight, Booktabs
              Studio, Worktree Workbench, Sheet Bench, and the Complete
              Academic Publishing Bundle are built by LabFlow Studio / Draft
              &amp; Ledger, the team behind LabBench Index. Each appears only
              for workflows where it fits — citation audits, AI equation
              export, booktabs tables, publishing templates, or JetBrains
              worktree and spreadsheet workflows.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {stack.makerTools.map((tool) => (
                <div
                  key={tool.slug}
                  className="flex flex-col justify-between rounded-md border border-surface-200 bg-white p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-ink-950">
                        <Link
                          href={`/tools/${tool.slug}`}
                          className="hover:text-indigo-600 hover:underline"
                        >
                          {tool.name}
                        </Link>
                      </h4>
                      <ScoreBadge score={tool.testedScore} />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-700">
                      {tool.tagline}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-surface-200/80 pt-2.5">
                    <span className="truncate font-mono text-[10px] text-ink-500">
                      {tool.startingPrice}
                    </span>
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                    >
                      Details
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        ) : null}

        {/* Matching Best-of-2026 Guides & X vs Y Comparisons */}
        {stack.matchingGuides.length > 0 ||
        stack.matchingComparisons.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 pt-2 lg:grid-cols-2">
            {stack.matchingGuides.length > 0 ? (
              <div className="rounded-lg border border-surface-200 bg-white p-5">
                <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  Matching Best-of-2026 Guides
                </h3>
                <ul className="mt-3 divide-y divide-surface-200">
                  {stack.matchingGuides.map((guide) => (
                    <li key={guide.slug} className="py-3 first:pt-1 last:pb-0">
                      <Link
                        href={`/best/${guide.slug}`}
                        className="group flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-ink-950 group-hover:text-indigo-600">
                            {guide.shortTitle}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-700">
                            {guide.categoryLabel} · {guide.picks.length} ranked
                            picks
                          </p>
                        </div>
                        <ArrowRight
                          className="mt-1 h-4 w-4 shrink-0 text-ink-500 group-hover:text-indigo-600"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {stack.matchingComparisons.length > 0 ? (
              <div className="rounded-lg border border-surface-200 bg-white p-5">
                <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-700">
                  <Scale className="h-4 w-4" aria-hidden="true" />
                  Matching X vs Y Comparisons
                </h3>
                <ul className="mt-3 divide-y divide-surface-200">
                  {stack.matchingComparisons.map((comp) => (
                    <li key={comp.slug} className="py-3 first:pt-1 last:pb-0">
                      <Link
                        href={`/compare/${comp.slug}`}
                        className="group flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-ink-950 group-hover:text-indigo-600">
                            {comp.title}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-ink-700">
                            {comp.summary}
                          </p>
                        </div>
                        <ArrowRight
                          className="mt-1 h-4 w-4 shrink-0 text-ink-500 group-hover:text-indigo-600"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Quick Legend Strip */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-md border border-surface-200 bg-surface-50 px-4 py-3 font-mono text-[11px] text-ink-500">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            All specs verified {SITE.lastVerified}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FileCode2 className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
            {tools.length} indexed tools scored live
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-ink-500" aria-hidden="true" />
            <Link href="/methodology" className="underline hover:text-ink-950">
              Editorial scoring rubric
            </Link>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
            Zero server tracking — runs 100% in your browser
          </span>
        </div>
      </section>
    </div>
  );
}
