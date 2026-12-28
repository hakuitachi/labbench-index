"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import type {
  Category,
  DeploymentModel,
  Pillar,
  ToolEntry,
} from "@/types/directory";
import {
  CapabilityPill,
  DeploymentBadge,
  FeaturedBadge,
  PricingBadge,
  ScoreBadge,
} from "./Badges";

type PillarFilter = "all" | Pillar;
type DeploymentFilter = "all" | DeploymentModel;
type SortOption = "score-desc" | "name-asc" | "free-first";

interface DirectoryExplorerProps {
  tools: ToolEntry[];
  categories: Category[];
}

function isFreeTierTool(tool: ToolEntry): boolean {
  return (
    tool.pricingModel === "Free" ||
    tool.pricingModel === "Open Source" ||
    tool.pricingModel === "Freemium"
  );
}

function pricingSortRank(tool: ToolEntry): number {
  switch (tool.pricingModel) {
    case "Free":
      return 0;
    case "Open Source":
      return 1;
    case "Freemium":
      return 2;
    case "Paid":
      return 3;
  }
}

export function DirectoryExplorer({
  tools,
  categories,
}: DirectoryExplorerProps) {
  const [query, setQuery] = useState("");
  const [pillar, setPillar] = useState<PillarFilter>("all");
  const [category, setCategory] = useState<string>("all");
  const [deployment, setDeployment] = useState<DeploymentFilter>("all");
  const [freeTierOnly, setFreeTierOnly] = useState(false);
  const [requireLatex, setRequireLatex] = useState(false);
  const [requireCitation, setRequireCitation] = useState(false);
  const [requireMcp, setRequireMcp] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("score-desc");

  const availableCategories = useMemo(() => {
    if (pillar === "all") return categories;
    const set = new Set(
      tools.filter((t) => t.pillar === pillar).map((t) => t.category),
    );
    return categories.filter((c) => set.has(c));
  }, [categories, pillar, tools]);

  const hasActiveFilters =
    query.trim() !== "" ||
    pillar !== "all" ||
    category !== "all" ||
    deployment !== "all" ||
    freeTierOnly ||
    requireLatex ||
    requireCitation ||
    requireMcp ||
    sortBy !== "score-desc";

  const resetFilters = () => {
    setQuery("");
    setPillar("all");
    setCategory("all");
    setDeployment("all");
    setFreeTierOnly(false);
    setRequireLatex(false);
    setRequireCitation(false);
    setRequireMcp(false);
    setSortBy("score-desc");
  };

  const handlePillarChange = (next: PillarFilter) => {
    setPillar(next);
    if (
      next !== "all" &&
      category !== "all" &&
      !tools.some((t) => t.pillar === next && t.category === category)
    ) {
      setCategory("all");
    }
  };

  const filteredTools = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matched = tools.filter((tool) => {
      if (pillar !== "all" && tool.pillar !== pillar) return false;
      if (category !== "all" && tool.category !== category) return false;
      if (deployment !== "all" && tool.deployment !== deployment) return false;
      if (freeTierOnly && !isFreeTierTool(tool)) return false;
      if (requireLatex && !tool.latexSupport.supported) return false;
      if (requireCitation && !tool.citationSupport.supported) return false;
      if (requireMcp && !tool.mcpSupport.supported) return false;

      if (normalizedQuery) {
        const haystack = [
          tool.name,
          tool.tagline,
          tool.category,
          tool.bestFor,
          tool.pricingModel,
          tool.freeTierDetails,
          tool.deployment,
          tool.latexSupport.note,
          tool.citationSupport.note,
          tool.mcpSupport.note,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "name-asc") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "free-first") {
        const rankDiff = pricingSortRank(a) - pricingSortRank(b);
        if (rankDiff !== 0) return rankDiff;
        return (b.testedScore ?? -1) - (a.testedScore ?? -1);
      }
      // score-desc
      if ((b.testedScore ?? -1) !== (a.testedScore ?? -1)) {
        return (b.testedScore ?? -1) - (a.testedScore ?? -1);
      }
      return a.name.localeCompare(b.name);
    });
  }, [
    tools,
    query,
    pillar,
    category,
    deployment,
    freeTierOnly,
    requireLatex,
    requireCitation,
    requireMcp,
    sortBy,
  ]);

  const stemCount = useMemo(
    () => tools.filter((t) => t.pillar === "stem").length,
    [tools],
  );
  const devCount = useMemo(
    () => tools.filter((t) => t.pillar === "developer").length,
    [tools],
  );

  return (
    <section id="directory" aria-labelledby="directory-heading" className="pb-12">
      {/* Sticky Filter Bar */}
      <div className="sticky top-16 z-30 border-y border-surface-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Row 1: Pillar Tabs + Search */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter by pillar"
              className="inline-flex rounded-md border border-surface-200 bg-surface-50 p-0.5"
            >
              {(
                [
                  { id: "all", label: `All (${tools.length})` },
                  { id: "stem", label: `STEM & Research (${stemCount})` },
                  { id: "developer", label: `Developer & MCP (${devCount})` },
                ] as const
              ).map((tab) => {
                const active = pillar === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handlePillarChange(tab.id)}
                    className={`rounded px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                      active
                        ? "bg-ink-950 text-white shadow-sm"
                        : "text-ink-700 hover:text-ink-950"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative flex-1 lg:max-w-md">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools, LaTeX, BibTeX, MCP, local models..."
                aria-label="Search verified tools"
                className="w-full rounded-md border border-surface-200 bg-surface-50 py-2 pl-9 pr-3 text-sm text-ink-950 placeholder:text-ink-500 focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Row 2: Facets, Capability Toggles, Sort, Count */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-ink-500 sm:inline-flex">
              <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
              Specs:
            </span>

            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-md border border-surface-200 bg-white px-2.5 py-1.5 text-xs font-medium text-ink-900 focus:border-indigo-500 focus:outline-none"
            >
              <option value="all">All Categories</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by deployment model"
              value={deployment}
              onChange={(e) =>
                setDeployment(e.target.value as DeploymentFilter)
              }
              className="rounded-md border border-surface-200 bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-ink-900 focus:border-indigo-500 focus:outline-none"
            >
              <option value="all">Deployment: All</option>
              <option value="Cloud">Cloud</option>
              <option value="Local">Local</option>
              <option value="Hybrid">Hybrid</option>
            </select>

            <button
              type="button"
              onClick={() => setFreeTierOnly((v) => !v)}
              aria-pressed={freeTierOnly}
              className={`rounded-md border px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                freeTierOnly
                  ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                  : "border-surface-200 bg-white text-ink-700 hover:border-ink-950/30 hover:text-ink-950"
              }`}
            >
              Free Tier
            </button>

            <div className="h-4 w-px bg-surface-200" aria-hidden="true" />

            {(
              [
                {
                  label: "LaTeX",
                  active: requireLatex,
                  toggle: () => setRequireLatex((v) => !v),
                },
                {
                  label: "Citation",
                  active: requireCitation,
                  toggle: () => setRequireCitation((v) => !v),
                },
                {
                  label: "MCP",
                  active: requireMcp,
                  toggle: () => setRequireMcp((v) => !v),
                },
              ] as const
            ).map((cap) => (
              <button
                key={cap.label}
                type="button"
                onClick={cap.toggle}
                aria-pressed={cap.active}
                className={`rounded-md border px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  cap.active
                    ? "border-indigo-600 bg-indigo-50 text-indigo-800"
                    : "border-surface-200 bg-white text-ink-700 hover:border-ink-950/30 hover:text-ink-950"
                }`}
              >
                {cap.label}
              </button>
            ))}

            <div className="ml-auto flex items-center gap-2">
              <select
                aria-label="Sort tools"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-md border border-surface-200 bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-ink-900 focus:border-indigo-500 focus:outline-none"
              >
                <option value="score-desc">Sort: Highest Score</option>
                <option value="name-asc">Sort: Name A–Z</option>
                <option value="free-first">Sort: Free First</option>
              </select>

              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-md border border-surface-200 bg-surface-50 px-2.5 py-1.5 font-mono text-xs font-medium text-ink-700 transition-colors hover:border-ink-950/30 hover:bg-white hover:text-ink-950"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Results Header + Grid */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2
            id="directory-heading"
            className="text-lg font-semibold tracking-tight text-ink-950"
          >
            Verified Tool Index
          </h2>
          <p
            aria-live="polite"
            className="font-mono text-xs font-medium text-ink-500"
          >
            Showing{" "}
            <span className="font-semibold text-ink-950">
              {filteredTools.length}
            </span>{" "}
            of {tools.length} tools
          </p>
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-lg border border-dashed border-surface-200 bg-white px-6 py-14 text-center">
            <p className="text-base font-semibold text-ink-950">
              No tools match your current specification filters.
            </p>
            <p className="mt-1 text-sm text-ink-500">
              Try clearing a capability toggle or broadening your search term.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-ink-950 px-4 py-2 font-mono text-xs font-medium text-white hover:bg-indigo-600"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => (
              <article
                key={tool.slug}
                className="group flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-5 transition-all hover:border-ink-950/35 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[11px] font-medium text-ink-500">
                          {tool.category}
                        </span>
                        {tool.featured || tool.isMakerProduct ? (
                          <FeaturedBadge
                            label={tool.isMakerProduct ? "Maker" : "Featured"}
                          />
                        ) : null}
                      </div>
                      <h3 className="mt-1 truncate text-base font-semibold tracking-tight text-ink-950 group-hover:text-indigo-600">
                        <Link href={`/tools/${tool.slug}`}>{tool.name}</Link>
                      </h3>
                    </div>
                    <ScoreBadge score={tool.testedScore} />
                  </div>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-700">
                    {tool.tagline}
                  </p>

                  {/* Pricing + Free Tier Snippet */}
                  <div className="mt-4 space-y-1.5 rounded-md border border-surface-200/80 bg-surface-50/70 p-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <PricingBadge
                        pricingModel={tool.pricingModel}
                        startingPrice={tool.startingPrice}
                      />
                    </div>
                    <p className="line-clamp-2 text-xs leading-relaxed text-ink-700">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-500">
                        Free tier:{" "}
                      </span>
                      {tool.freeTierDetails}
                    </p>
                  </div>

                  {/* Deployment + Capabilities */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                    <DeploymentBadge deployment={tool.deployment} />
                    <CapabilityPill
                      label="LaTeX"
                      supported={tool.latexSupport.supported}
                      note={tool.latexSupport.note}
                    />
                    <CapabilityPill
                      label="Citation"
                      supported={tool.citationSupport.supported}
                      note={tool.citationSupport.note}
                    />
                    <CapabilityPill
                      label="MCP"
                      supported={tool.mcpSupport.supported}
                      note={tool.mcpSupport.note}
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-surface-200/80 pt-3">
                  <span className="font-mono text-[11px] text-ink-500">
                    Verified {tool.lastVerified}
                  </span>
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-950 transition-colors group-hover:text-indigo-600"
                  >
                    Inspect Review
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
