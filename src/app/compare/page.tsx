import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import { SITE } from "@/config/site";
import { COMPARISONS, getToolBySlug } from "@/data";
import { PillarBadge, ScoreBadge } from "@/components/Badges";
import { HubLinks } from "@/components/HubLinks";
import { JsonLd } from "@/components/JsonLd";
import {
  breadcrumbJsonLd,
  collectionPageJsonLd,
  withDefaultSocialImage,
} from "@/lib/seo";

export const metadata: Metadata = withDefaultSocialImage({
  title: "X vs Y Tool Comparisons — STEM & Developer AI Comparisons",
  description:
    "Side-by-side specification comparisons of STEM research writing, LaTeX, citation, AI coding, and MCP tools — with pricing, free tiers, and workflow verdicts.",
  alternates: {
    canonical: "/compare",
  },
  openGraph: {
    title: `X vs Y Tool Comparisons | ${SITE.name}`,
    description:
      "Side-by-side specification comparisons of STEM research writing, LaTeX, citation, AI coding, and MCP tools.",
    url: `${SITE.url}/compare`,
  },
});

export default function CompareIndexPage() {
  const stemComparisons = COMPARISONS.filter((c) => c.pillar === "stem");
  const devComparisons = COMPARISONS.filter((c) => c.pillar === "developer");
  const listedComparisons = [...stemComparisons, ...devComparisons];
  const collectionJsonLd = collectionPageJsonLd({
    name: "X vs Y Tool Comparisons",
    description:
      "Side-by-side specification comparisons of STEM research writing, LaTeX, citation, AI coding, and MCP tools.",
    url: `${SITE.url}/compare`,
    items: listedComparisons.map((comparison) => ({
      name: comparison.title,
      url: `${SITE.url}/compare/${comparison.slug}`,
    })),
  });
  const crumbsJsonLd = breadcrumbJsonLd([
    { name: "Home", url: SITE.url },
    { name: "Comparisons", url: `${SITE.url}/compare` },
  ]);
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "X vs Y Tool Comparisons",
    numberOfItems: listedComparisons.length,
    itemListElement: listedComparisons.map((comparison, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: comparison.title,
      url: `${SITE.url}/compare/${comparison.slug}`,
    })),
  };

  const renderSection = (
    id: string,
    kicker: string,
    heading: string,
    items: typeof COMPARISONS,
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
          {items.length} comparisons
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {items.map((comparison) => {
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
                    Information dated {comparison.lastVerified}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink-950 group-hover:text-indigo-600">
                  <Link href={`/compare/${comparison.slug}`}>
                    {comparison.title}
                  </Link>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-700">
                  {comparison.summary}
                </p>

                {toolA && toolB ? (
                  <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-md border border-surface-200/80 bg-surface-50 px-3 py-2.5 text-xs">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="truncate font-semibold text-ink-900">
                        {toolA.name}
                      </span>
                      <ScoreBadge score={toolA.testedScore} />
                    </div>
                    <span className="px-1 font-mono text-[10px] font-bold uppercase text-ink-500">
                      VS
                    </span>
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="truncate font-semibold text-ink-900">
                        {toolB.name}
                      </span>
                      <ScoreBadge score={toolB.testedScore} />
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-surface-200/80 pt-3">
                <span className="font-mono text-[11px] text-ink-500">
                  {comparison.specRows.length} spec rows · {comparison.faqs.length} FAQs
                </span>
                <Link
                  href={`/compare/${comparison.slug}`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-950 group-hover:text-indigo-600"
                >
                  Inspect Comparison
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
      <JsonLd data={itemListJsonLd} />
      <JsonLd data={crumbsJsonLd} />
      <header className="max-w-3xl">
        <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700">
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          Head-to-Head Index
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          X vs Y Tool Comparisons ({COMPARISONS.length})
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-700">
          Direct specification matchups comparing pricing, free tiers, local vs.
          cloud execution, LaTeX fidelity, citation verification, and MCP
          interoperability — so you can pick the right tool without marketing
          fluff.
        </p>
      </header>

      {renderSection(
        "stem-comparisons",
        "Pillar 01",
        "STEM & Research Writing Comparisons",
        stemComparisons,
      )}
      {renderSection(
        "dev-comparisons",
        "Pillar 02",
        "Developer AI, Agents & MCP Comparisons",
        devComparisons,
      )}

      <HubLinks
        current="/compare"
        heading="Pair a comparison with a guide or stack"
      />
    </div>
  );
}
