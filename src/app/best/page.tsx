import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Trophy } from "lucide-react";
import { SITE } from "@/config/site";
import { BEST_GUIDES, getToolBySlug } from "@/data";
import { PillarBadge, ScoreBadge } from "@/components/Badges";
import { MonetizationCta } from "@/components/MonetizationCta";
import { UpdatedDate } from "@/components/UpdatedDate";
import { JsonLd } from "@/components/JsonLd";
import { LISTING_DATES } from "@/lib/content-dates";
import {
  articleDatesJsonLd,
  breadcrumbJsonLd,
  collectionPageJsonLd,
  withDefaultSocialImage,
} from "@/lib/seo";
import type { BestGuide } from "@/types/directory";

export const metadata: Metadata = withDefaultSocialImage({
  title: "Best-of-2026 Roundup Guides — Tested STEM & Developer AI Tools",
  description:
    "Hands-on ranked Best-of-2026 buyer's guides across STEM research writing, LaTeX, citation verification, AI coding agents, and MCP tooling — with live pricing, free tiers, and honest limitations.",
  alternates: {
    canonical: "/best",
  },
  openGraph: {
    title: `Best-of-2026 Roundup Guides | ${SITE.name}`,
    description:
      "Hands-on ranked Best-of-2026 guides for STEM researchers and AI developers — backed by verified specs and 1–10 editorial rubric scores.",
    url: `${SITE.url}/best`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Best-of-2026 Roundup Guides | ${SITE.name}`,
    description:
      "Hands-on ranked Best-of-2026 guides for STEM researchers and AI developers.",
  },
});

export default function BestGuidesIndexPage() {
  const stemGuides = BEST_GUIDES.filter((g) => g.pillar === "stem");
  const devGuides = BEST_GUIDES.filter((g) => g.pillar === "developer");
  const listedGuides = [...stemGuides, ...devGuides];
  const dates = LISTING_DATES.best;
  const collectionJsonLd = collectionPageJsonLd({
    name: "Best-of-2026 Roundup Guides",
    description:
      "Hands-on ranked Best-of-2026 guides for STEM researchers and AI developers.",
    url: `${SITE.url}/best`,
    items: listedGuides.map((guide) => ({
      name: guide.title,
      url: `${SITE.url}/best/${guide.slug}`,
    })),
  });
  const crumbsJsonLd = breadcrumbJsonLd([
    { name: "Home", url: SITE.url },
    { name: "Best-of-2026 Guides", url: `${SITE.url}/best` },
  ]);
  const articleJsonLd = articleDatesJsonLd({
    headline: "Best-of-2026 Roundup Guides",
    description:
      "Hands-on ranked Best-of-2026 guides for STEM researchers and AI developers.",
    url: `${SITE.url}/best`,
    datePublished: dates.datePublished,
    dateModified: dates.dateModified,
  });

  const renderSection = (
    id: string,
    kicker: string,
    heading: string,
    items: BestGuide[],
  ) => (
    <section aria-labelledby={id} className="mt-12 first:mt-8">
      <div className="mb-5 flex items-baseline justify-between border-b border-surface-200 pb-3">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-500">
            {kicker}
          </p>
          <h2
            id={id}
            className="mt-1 text-2xl font-semibold tracking-tight text-ink-950"
          >
            {heading}
          </h2>
        </div>
        <span className="font-mono text-xs text-ink-500">
          {items.length} {items.length === 1 ? "guide" : "guides"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {items.map((guide) => {
          const sortedPicks = [...guide.picks].sort((a, b) => a.rank - b.rank);
          const topPick = sortedPicks[0];
          const topTool = topPick ? getToolBySlug(topPick.toolSlug) : undefined;

          return (
            <article
              key={guide.slug}
              className="group flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-5 transition-all hover:border-ink-950/35 hover:shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <PillarBadge pillar={guide.pillar} />
                    <span className="rounded border border-surface-200 bg-surface-50 px-2 py-0.5 font-mono text-[10px] font-medium text-ink-700">
                      {guide.categoryLabel}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-ink-500">
                    Verified {guide.lastVerified}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink-950 group-hover:text-indigo-600">
                  <Link href={`/best/${guide.slug}`}>{guide.title}</Link>
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-700">
                  {guide.testedVerdict}
                </p>

                {topPick ? (
                  <div className="mt-4 rounded-md border border-surface-200/80 bg-surface-50 px-3.5 py-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        #1 Pick · {topPick.awardLabel}
                      </span>
                      {topTool ? (
                        <ScoreBadge score={topTool.testedScore} />
                      ) : null}
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-ink-950">
                      {topTool ? topTool.name : topPick.toolSlug}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-ink-700">
                      {topPick.bestForLine}
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-surface-200/80 pt-3">
                <span className="font-mono text-[11px] text-ink-500">
                  {guide.picks.length} ranked picks · {guide.faqs.length} FAQs
                </span>
                <Link
                  href={`/best/${guide.slug}`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-950 group-hover:text-indigo-600"
                >
                  Read Guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={collectionJsonLd} />
      <JsonLd data={crumbsJsonLd} />
      <JsonLd data={articleJsonLd} />
      <header className="max-w-3xl">
        <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
          <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
          Ranked Editorial Roundups
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          Best-of-2026 Roundup Guides ({BEST_GUIDES.length})
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-700">
          Hands-on ranked shortlists for STEM researchers, LaTeX authors, and AI
          engineers. Every guide pulls live verified pricing, free-tier caps,
          local/cloud specs, and honest limitations directly from the LabBench
          Index database.
        </p>
        <div className="mt-3">
          <UpdatedDate
            datePublished={dates.datePublished}
            dateModified={dates.dateModified}
          />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-700">
          Prefer an interactive shortlist? Open the{" "}
          <Link href="/stack-finder" className="font-medium text-indigo-600 hover:underline">
            AI Research &amp; Dev Stack Finder
          </Link>{" "}
          to match a workflow, budget, and local-privacy constraint to verified tools.
        </p>
      </header>

      {renderSection(
        "stem-best-guides",
        "Pillar 01",
        "STEM & Academic Research",
        stemGuides,
      )}
      {renderSection(
        "dev-best-guides",
        "Pillar 02",
        "Developer AI & MCP",
        devGuides,
      )}

      <MonetizationCta />
    </div>
  );
}
