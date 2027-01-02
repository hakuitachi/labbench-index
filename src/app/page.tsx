import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Scale,
} from "lucide-react";
import { SITE } from "@/config/site";
import {
  ALL_CATEGORIES,
  ANSWERS,
  BEST_GUIDES,
  COMPARISONS,
  TOOLS,
  getToolBySlug,
} from "@/data";
import { CuratedGuideLinks } from "@/components/HubLinks";
import { FeaturedSpotlight } from "@/components/FeaturedSpotlight";
import { EcosystemLinks } from "@/components/EcosystemLinks";
import { OperatorFreeTools } from "@/components/OperatorFreeTools";
import { DirectoryExplorer } from "@/components/DirectoryExplorer";
import { PillarBadge, ScoreBadge } from "@/components/Badges";

export default function HomePage() {
  const previewComparisons = [
    ...COMPARISONS.filter((c) => c.pillar === "stem").slice(0, 3),
    ...COMPARISONS.filter((c) => c.pillar === "developer").slice(0, 3),
  ].slice(0, 6);

  const previewAnswers = [
    ...ANSWERS.filter((a) => a.pillar === "stem").slice(0, 3),
    ...ANSWERS.filter((a) => a.pillar === "developer").slice(0, 3),
  ].slice(0, 6);

  return (
    <div>
      {/* Editorial Hero Masthead */}
      <section className="border-b border-surface-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-surface-200 bg-surface-50 px-3 py-1 font-mono text-[11px] font-medium text-ink-700">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              <span>INDEPENDENT DIRECTORY</span>
              <span className="text-ink-500">·</span>
              <span className="text-ink-500">Information dated {SITE.lastVerified}</span>
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink-950 sm:text-5xl sm:leading-[1.1]">
              Directory of STEM Research Writing &amp; Developer AI / MCP
              Tools
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-700 sm:text-lg">
              Technical profiles with pricing and free-tier limits compiled from
              official sources, local vs. cloud deployment, LaTeX, citation
              integrity, and MCP support. Built for researchers and engineers who read the spec
              sheet before trusting a workflow.
            </p>

            {/* Primary & Sponsor CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#directory"
                className="inline-flex items-center gap-2 rounded-md bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ink-900"
              >
                <span>Browse Directory</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/submit"
                className="inline-flex items-center gap-2 rounded-md border border-indigo-600 bg-indigo-50/70 px-5 py-2.5 text-sm font-semibold text-indigo-800 transition-colors hover:bg-indigo-600 hover:text-white"
              >
                <span>Submit / Feature Your Tool ($49)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/stack-finder"
                className="inline-flex items-center gap-2 rounded-md border border-emerald-600 bg-emerald-50/80 px-4 py-2.5 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-600 hover:text-white"
              >
                <span>Launch Stack Finder</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/best"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-xs font-medium text-ink-700 hover:text-ink-950 hover:underline"
              >
                {BEST_GUIDES.length} Best-of-2026 Guides →
              </Link>
            </div>
          </div>

          {/* Live Verified Counts Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-surface-200 pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-lg border border-surface-200 bg-surface-50/70 p-4">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-ink-950">
                  {TOOLS.length} Listed Tools
                </p>
                <p className="mt-0.5 text-xs text-ink-500">
                  Across {ALL_CATEGORIES.length} STEM &amp; developer categories
                </p>
              </div>
            </div>

            <Link
              href="/compare"
              className="group flex items-start gap-3 rounded-lg border border-surface-200 bg-surface-50/70 p-4 transition-colors hover:border-indigo-300 hover:bg-white"
            >
              <Scale
                className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-ink-950 group-hover:text-indigo-600">
                  {COMPARISONS.length} X vs Y Comparisons
                </p>
                <p className="mt-0.5 text-xs text-ink-500">
                  Head-to-head spec matrices &amp; workflow verdicts
                </p>
              </div>
            </Link>

            <Link
              href="/answers"
              className="group flex items-start gap-3 rounded-lg border border-surface-200 bg-surface-50/70 p-4 transition-colors hover:border-emerald-300 hover:bg-white"
            >
              <BookOpen
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-ink-950 group-hover:text-emerald-700">
                  {ANSWERS.length} AEO Answers
                </p>
                <p className="mt-0.5 text-xs text-ink-500">
                  Direct 50-word verdicts + selection rubrics
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured & Sponsor Spotlight */}
      <FeaturedSpotlight />

      {/* Interactive Directory Explorer */}
      <DirectoryExplorer tools={TOOLS} categories={ALL_CATEGORIES} />

      {/* Selected guides and comparisons */}
      <div className="mx-auto max-w-7xl border-t border-surface-200 px-4 py-4 sm:px-6 lg:px-8">
        <CuratedGuideLinks page="/" />
      </div>

      {/* Curated X vs Y Comparisons Preview */}
      <section
        aria-labelledby="comparisons-preview-heading"
        className="mx-auto max-w-7xl border-t border-surface-200 px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-700">
              Head-to-Head Analysis
            </p>
            <h2
              id="comparisons-preview-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-ink-950"
            >
              X vs Y Tool Comparisons
            </h2>
          </div>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
          >
            View all {COMPARISONS.length} comparisons
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {previewComparisons.map((comparison) => {
            const toolA = getToolBySlug(comparison.toolASlug);
            const toolB = getToolBySlug(comparison.toolBSlug);

            return (
              <article
                key={comparison.slug}
                className="group flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-5 transition-all hover:border-ink-950/35 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <PillarBadge pillar={comparison.pillar} />
                    <span className="font-mono text-[11px] text-ink-500">
                      {comparison.lastVerified}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold tracking-tight text-ink-950 group-hover:text-indigo-600">
                    <Link href={`/compare/${comparison.slug}`}>
                      {comparison.title}
                    </Link>
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-700">
                    {comparison.summary}
                  </p>

                  {toolA && toolB ? (
                    <div className="mt-4 flex min-w-0 items-center justify-between gap-2 overflow-hidden rounded border border-surface-200/80 bg-surface-50 px-3 py-2 text-xs">
                      <span className="flex min-w-0 items-center gap-1.5 font-medium text-ink-900">
                        <span className="truncate">{toolA.name}</span>
                        <ScoreBadge score={toolA.testedScore} />
                      </span>
                      <span className="shrink-0 font-mono text-[10px] font-semibold uppercase text-ink-500">
                        vs
                      </span>
                      <span className="flex min-w-0 items-center gap-1.5 font-medium text-ink-900">
                        <span className="truncate">{toolB.name}</span>
                        <ScoreBadge score={toolB.testedScore} />
                      </span>
                    </div>
                  ) : null}
                </div>

                <div className="mt-4 border-t border-surface-200/80 pt-3">
                  <Link
                    href={`/compare/${comparison.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-950 group-hover:text-indigo-600"
                  >
                    Read spec verdict
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Curated AEO Scenario Answers Preview */}
      <section
        aria-labelledby="answers-preview-heading"
        className="mx-auto max-w-7xl border-t border-surface-200 px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
              Workflow Decision Guides
            </p>
            <h2
              id="answers-preview-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-ink-950"
            >
              AEO Scenario Answers
            </h2>
          </div>
          <Link
            href="/answers"
            className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
          >
            View all {ANSWERS.length} AEO answers
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {previewAnswers.map((answer) => (
            <article
              key={answer.slug}
              className="group flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-5 transition-all hover:border-ink-950/35 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <PillarBadge pillar={answer.pillar} />
                  <span className="font-mono text-[11px] text-ink-500">
                    {answer.topicTag}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-semibold tracking-tight text-ink-950 group-hover:text-emerald-700">
                  <Link href={`/answers/${answer.slug}`}>
                    {answer.question}
                  </Link>
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-700">
                  {answer.directAnswer}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-surface-200/80 pt-3">
                <span className="font-mono text-[11px] text-ink-500">
                  {answer.recommendations.length} listed picks
                </span>
                <Link
                  href={`/answers/${answer.slug}`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-950 group-hover:text-emerald-700"
                >
                  Read direct answer
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <OperatorFreeTools pageKey="home" />
        <EcosystemLinks />
      </div>
    </div>
  );
}
