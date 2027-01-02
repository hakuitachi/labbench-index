import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  HelpCircle,
  Info,
  MessageSquareText,
  Scale,
  Trophy,
  XCircle,
} from "lucide-react";
import { SITE } from "@/config/site";
import { getOutboundUrl } from "@/config/affiliates";
import { SPONSORED_LINK_REL } from "@/config/monetization";
import {
  BEST_GUIDES,
  getAnswerBySlug,
  getBestGuideBySlug,
  getComparisonBySlug,
  getToolBySlug,
} from "@/data";
import {
  CapabilityPill,
  DeploymentBadge,
  FeaturedBadge,
  PillarBadge,
  PricingBadge,
  ScoreBadge,
  SponsoredBadge,
} from "@/components/Badges";
import { JsonLd } from "@/components/JsonLd";
import { MonetizationCta } from "@/components/MonetizationCta";
import { ConversionOffer } from "@/components/ConversionOffer";
import { UpdatedDate } from "@/components/UpdatedDate";
import { getConversionOffers } from "@/lib/conversion-offers";
import { getContentDates } from "@/lib/content-dates";
import { articleDatesJsonLd, withDefaultSocialImage } from "@/lib/seo";
import { RelatedReading } from "@/components/RelatedReading";
import { CuratedGuideLinks } from "@/components/HubLinks";
import { OperatorFreeTools } from "@/components/OperatorFreeTools";
import { getRelatedBestGuides } from "@/lib/related-links";
import type { AnswerPage, ComparisonPage } from "@/types/directory";

interface BestGuideDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BEST_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: BestGuideDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getBestGuideBySlug(slug);
  if (!guide) {
    return { title: "Guide Not Found" };
  }

  return withDefaultSocialImage({
    title: guide.title,
    description: guide.metaDescription,
    alternates: {
      canonical: `/best/${guide.slug}`,
    },
    openGraph: {
      title: guide.title,
      description: guide.metaDescription,
      url: `${SITE.url}/best/${guide.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.metaDescription,
    },
  });
}

export default async function BestGuideDetailPage({
  params,
}: BestGuideDetailProps) {
  const { slug } = await params;
  const guide = getBestGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const sortedPicks = [...guide.picks].sort((a, b) => a.rank - b.rank);
  const podiumPicks = sortedPicks.slice(0, 3);

  const relatedComparisons = guide.relatedComparisonSlugs
    .map((cSlug) => getComparisonBySlug(cSlug))
    .filter((c): c is ComparisonPage => Boolean(c));

  const relatedAnswers = guide.relatedAnswerSlugs
    .map((aSlug) => getAnswerBySlug(aSlug))
    .filter((a): a is AnswerPage => Boolean(a));

  const dates = getContentDates(guide.slug);
  const conversionOffers = getConversionOffers("best", guide.slug);
  const relatedGuides = getRelatedBestGuides(guide.slug, 3);
  const articleJsonLd = articleDatesJsonLd({
    headline: guide.title,
    description: guide.metaDescription,
    url: `${SITE.url}/best/${guide.slug}`,
    datePublished: dates.datePublished,
    dateModified: dates.dateModified,
  });

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: guide.title,
    description: guide.metaDescription,
    numberOfItems: sortedPicks.length,
    itemListElement: sortedPicks.map((pick) => {
      const tool = getToolBySlug(pick.toolSlug);
      return {
        "@type": "ListItem",
        position: pick.rank,
        name: tool ? `${tool.name} — ${pick.awardLabel}` : pick.toolSlug,
        url: `${SITE.url}/tools/${pick.toolSlug}`,
        description: pick.whyItWon,
      };
    }),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Best-of-2026 Guides",
        item: `${SITE.url}/best`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.title,
        item: `${SITE.url}/best/${guide.slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={itemListJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={articleJsonLd} />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-500"
      >
        <Link
          href="/best"
          className="inline-flex items-center gap-1 hover:text-ink-950 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All Best-of-2026 Guides
        </Link>
        <span>/</span>
        <span>{guide.categoryLabel}</span>
        <span>/</span>
        <span className="font-semibold text-ink-950">{guide.shortTitle}</span>
      </nav>

      {/* Editorial Header */}
      <header>
        <div className="flex flex-wrap items-center gap-2.5">
          <PillarBadge pillar={guide.pillar} />
          <span className="rounded border border-surface-200 bg-white px-2 py-0.5 font-mono text-xs text-ink-700">
            {guide.categoryLabel}
          </span>
          <span className="font-mono text-xs text-ink-500">
            {sortedPicks.length} Ranked Picks · Information dated {guide.lastVerified}
          </span>
          <UpdatedDate
            datePublished={dates.datePublished}
            dateModified={dates.dateModified}
          />
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
          {guide.testingNotes}
        </p>

        {/* Top Editorial Verdict Callout */}
        <div
          role="region"
          aria-label="Top Editorial Verdict"
          className="mt-6 rounded-lg border-l-4 border-emerald-600 border-y border-r border-y-emerald-200/80 border-r-emerald-200/80 bg-white p-6 shadow-sm"
        >
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
            Top Editorial Verdict
          </p>
          <p className="mt-2 text-base font-medium leading-relaxed text-ink-950">
            {guide.testedVerdict}
          </p>
        </div>
      </header>

      <ConversionOffer offers={conversionOffers} />

      {/* Quick-Pick Podium (Top 3 Ranked Awards) */}
      {podiumPicks.length > 0 ? (
        <section aria-labelledby="podium-heading" className="mt-10">
          <div className="flex items-baseline justify-between gap-2">
            <h2
              id="podium-heading"
              className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink-950"
            >
              <Trophy className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              Quick-Pick Podium
            </h2>
            <span className="font-mono text-xs text-ink-500">
              Top {podiumPicks.length} ranked awards
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {podiumPicks.map((pick) => {
              const tool = getToolBySlug(pick.toolSlug);
              const isWinner = pick.rank === 1;

              return (
                <div
                  key={pick.toolSlug}
                  className={`flex flex-col justify-between rounded-lg border bg-white p-5 shadow-sm ${
                    isWinner
                      ? "border-emerald-300 ring-1 ring-emerald-100"
                      : "border-surface-200"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                          isWinner
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                            : "border-indigo-200 bg-indigo-50 text-indigo-800"
                        }`}
                      >
                        <Award className="h-3 w-3" aria-hidden="true" />#
                        {pick.rank} · {pick.awardLabel}
                      </span>
                      {tool ? <ScoreBadge score={tool.testedScore} /> : null}
                    </div>

                    <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink-950">
                      <Link
                        href={`/tools/${pick.toolSlug}`}
                        className="hover:text-indigo-600 hover:underline"
                      >
                        {tool ? tool.name : pick.toolSlug}
                      </Link>
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-ink-700">
                      {pick.bestForLine}
                    </p>

                    {tool ? (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        <PricingBadge
                          pricingModel={tool.pricingModel}
                          startingPrice={tool.startingPrice}
                        />
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-surface-200/80 pt-3">
                    <a
                      href={`#pick-${pick.rank}`}
                      className="font-mono text-[11px] font-medium text-ink-500 hover:text-ink-950"
                    >
                      Jump to #{pick.rank}
                    </a>
                    <Link
                      href={`/tools/${pick.toolSlug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                    >
                      Full review
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Full Verified Spec Comparison Table */}
      <section aria-labelledby="spec-comparison-heading" className="mt-10">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="spec-comparison-heading"
            className="text-xl font-semibold tracking-tight text-ink-950"
          >
            Specification Comparison
          </h2>
          <span className="font-mono text-xs text-ink-500">
            Specs · Information dated {guide.lastVerified}
          </span>
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border border-surface-200 bg-white">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-surface-200 bg-surface-50">
                <th className="px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Rank &amp; Tool
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Score
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Starting Price &amp; Free Tier
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Deployment
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  LaTeX / Citation / MCP
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 align-top">
              {sortedPicks.map((pick) => {
                const tool = getToolBySlug(pick.toolSlug);
                return (
                  <tr key={pick.toolSlug} className="hover:bg-surface-50/40">
                    <td className="w-56 px-4 py-4">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-ink-950 bg-ink-950 font-mono text-[11px] font-semibold text-white">
                          {pick.rank}
                        </span>
                        <div>
                          <Link
                            href={`/tools/${pick.toolSlug}`}
                            className="font-semibold text-ink-950 hover:text-indigo-600 hover:underline"
                          >
                            {tool ? tool.name : pick.toolSlug}
                          </Link>
                          <p className="mt-0.5 font-mono text-[11px] font-medium text-emerald-700">
                            {pick.awardLabel}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="w-24 px-4 py-4">
                      {tool ? (
                        <ScoreBadge score={tool.testedScore} />
                      ) : (
                        <span className="font-mono text-xs text-ink-500">—</span>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      {tool ? (
                        <div className="space-y-1.5">
                          <PricingBadge
                            pricingModel={tool.pricingModel}
                            startingPrice={tool.startingPrice}
                          />
                          <p className="text-xs leading-relaxed text-ink-700">
                            {tool.freeTierDetails}
                          </p>
                        </div>
                      ) : (
                        <span className="font-mono text-xs text-ink-500">—</span>
                      )}
                    </td>

                    <td className="w-28 px-4 py-4">
                      {tool ? (
                        <DeploymentBadge deployment={tool.deployment} />
                      ) : (
                        <span className="font-mono text-xs text-ink-500">—</span>
                      )}
                    </td>

                    <td className="w-52 px-4 py-4">
                      {tool ? (
                        <div className="flex flex-wrap gap-1.5">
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
                      ) : (
                        <span className="font-mono text-xs text-ink-500">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Ranked Tool Review Cards */}
      <section aria-labelledby="ranked-reviews-heading" className="mt-10">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="ranked-reviews-heading"
            className="text-xl font-semibold tracking-tight text-ink-950"
          >
            Ranked Reviews (#1–#{sortedPicks.length})
          </h2>
          <span className="font-mono text-xs text-ink-500">
            Independent 1–10 rubric
          </span>
        </div>

        {/* FTC Disclosure Note above first outbound link */}
        <div className="mt-4 rounded-md border border-surface-200 bg-surface-50 p-3.5 text-xs leading-relaxed text-ink-700">
          <div className="flex items-start gap-2">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-ink-500"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-ink-950">
                FTC &amp; Editorial Disclosure:{" "}
              </strong>
              LabBench Index is reader-supported. Outbound links to partner
              tools with verified affiliate programs are tagged{" "}
              <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px] text-ink-900">
                rel=&quot;sponsored&quot;
              </code>{" "}
              and may earn a commission at no extra cost to you. Maker tools
              built by LabFlow Studio are explicitly badged. Rankings and 1–10
              editorial scores are never influenced by commercial relationships.
              {guide.picks.some((pick) => pick.toolSlug === "paperpal")
                ? " Paperpal is included here for comparison; its outbound link on this roundup goes to the official Paperpal site and is not an affiliate link."
                : ""}{" "}
              <Link
                href="/methodology"
                className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-700"
              >
                Read our rubric
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-6">
          {sortedPicks.map((pick) => {
            const tool = getToolBySlug(pick.toolSlug);
            const outbound = tool
              ? getOutboundUrl(tool.slug, tool.website)
              : null;
            const conversionHasAffiliate = conversionOffers.some(
              (offer) => offer.kind === "affiliate" && offer.id === tool?.slug,
            );
            const outboundHref =
              conversionHasAffiliate && tool ? tool.website : outbound?.url;
            const useSponsoredRel = Boolean(
              tool &&
                !conversionHasAffiliate &&
                (tool.hasRecurringAffiliate || outbound?.isAffiliateActive),
            );

            return (
              <article
                key={pick.toolSlug}
                id={`pick-${pick.rank}`}
                className="scroll-mt-20 rounded-lg border border-surface-200 bg-white p-6 shadow-sm"
              >
                {/* Card Masthead */}
                <div className="flex flex-col justify-between gap-4 border-b border-surface-200 pb-5 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex h-6 items-center justify-center rounded bg-ink-950 px-2 font-mono text-xs font-semibold text-white">
                        #{pick.rank}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
                        <Award className="h-3 w-3" aria-hidden="true" />
                        {pick.awardLabel}
                      </span>
                      {tool?.isMakerProduct ? (
                        <FeaturedBadge label="Maker Product" />
                      ) : null}
                      {tool?.hasRecurringAffiliate ||
                      outbound?.isAffiliateActive ? (
                        <SponsoredBadge label="Affiliate Eligible" />
                      ) : null}
                    </div>

                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink-950">
                      <Link
                        href={`/tools/${pick.toolSlug}`}
                        className="hover:text-indigo-600 hover:underline"
                      >
                        {tool ? tool.name : pick.toolSlug}
                      </Link>
                    </h3>

                    {tool ? (
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                        {tool.tagline}
                      </p>
                    ) : null}
                  </div>

                  {tool && typeof tool.testedScore === "number" ? (
                    <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-500">
                        Editorial Score
                      </span>
                      <ScoreBadge score={tool.testedScore} size="lg" />
                    </div>
                  ) : null}
                </div>

                {/* Spec Strip */}
                {tool ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <PricingBadge
                      pricingModel={tool.pricingModel}
                      startingPrice={tool.startingPrice}
                    />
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
                ) : null}

                {/* Hands-On Why It Won, Best For, and Honest Key Limitation */}
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-md border border-surface-200 bg-surface-50/70 p-4 md:col-span-2">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-700">
                      Why It Won #{pick.rank}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-900">
                      {pick.whyItWon}
                    </p>
                  </div>

                  <div className="rounded-md border border-surface-200 bg-surface-50/70 p-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-indigo-700">
                      Best For
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-900">
                      {pick.bestForLine}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-md border border-amber-200/80 bg-amber-50/50 p-4">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-900">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Honest Key Limitation
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-900">
                    {pick.keyLimitation}
                  </p>
                </div>

                {/* 3 Pros & Top Cons from Tool */}
                {tool ? (
                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-md border border-surface-200 p-4">
                      <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                        <CheckCircle2
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Pros
                      </h4>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-700">
                        {tool.pros.map((pro, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                            <span>{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-md border border-surface-200 p-4">
                      <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-900">
                        <XCircle
                          className="h-3.5 w-3.5 text-rose-600"
                          aria-hidden="true"
                        />
                        Top Cons
                      </h4>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-700">
                        {tool.cons.slice(0, 3).map((con, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}

                {/* Action Footer */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-surface-200 pt-4">
                  <Link
                    href={`/tools/${pick.toolSlug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                  >
                    Read Full {tool ? tool.name : pick.toolSlug}{" "}
                    {tool && typeof tool.testedScore === "number"
                      ? "Review"
                      : "profile"}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  {tool && outbound ? (
                    <a
                      href={outboundHref ?? tool.website}
                      target="_blank"
                      rel={
                        useSponsoredRel
                          ? SPONSORED_LINK_REL
                          : "noopener noreferrer"
                      }
                      className="inline-flex items-center gap-1.5 rounded-md bg-ink-950 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-indigo-600"
                    >
                      <span>Visit Official Site</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Related X vs Y Comparisons & AEO Answers */}
      {relatedComparisons.length > 0 || relatedAnswers.length > 0 ? (
        <section
          aria-labelledby="related-crosslinks-heading"
          className="mt-12 space-y-8"
        >
          <h2 id="related-crosslinks-heading" className="sr-only">
            Related Comparisons and Workflow Answers
          </h2>

          {relatedComparisons.length > 0 ? (
            <div>
              <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink-950">
                <Scale
                  className="h-5 w-5 text-indigo-600"
                  aria-hidden="true"
                />
                Related X vs Y Comparisons
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedComparisons.map((comparison) => (
                  <Link
                    key={comparison.slug}
                    href={`/compare/${comparison.slug}`}
                    className="group flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-5 transition-all hover:border-indigo-400 hover:shadow-sm"
                  >
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-700">
                        Head-to-Head Comparison
                      </p>
                      <h4 className="mt-1.5 text-base font-semibold text-ink-950 group-hover:text-indigo-600">
                        {comparison.title}
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-700">
                        {comparison.summary}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-950 group-hover:text-indigo-600">
                      Compare specs
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {relatedAnswers.length > 0 ? (
            <div>
              <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink-950">
                <MessageSquareText
                  className="h-5 w-5 text-emerald-600"
                  aria-hidden="true"
                />
                Related Workflow Answers
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedAnswers.map((answer) => (
                  <Link
                    key={answer.slug}
                    href={`/answers/${answer.slug}`}
                    className="group flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-5 transition-all hover:border-emerald-400 hover:shadow-sm"
                  >
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                        AEO Answer · {answer.topicTag}
                      </p>
                      <h4 className="mt-1.5 text-base font-semibold text-ink-950 group-hover:text-emerald-700">
                        {answer.question}
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-700">
                        {answer.directAnswer}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-950 group-hover:text-emerald-700">
                      Read direct answer
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {/* FAQs */}
      {guide.faqs.length > 0 ? (
        <section aria-labelledby="best-faqs-heading" className="mt-10">
          <h2
            id="best-faqs-heading"
            className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink-950"
          >
            <HelpCircle className="h-5 w-5 text-ink-500" aria-hidden="true" />
            Frequently Asked Questions
          </h2>

          <dl className="mt-4 space-y-4">
            {guide.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-surface-200 bg-white p-5"
              >
                <dt className="text-base font-semibold text-ink-950">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-700">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <RelatedReading
        heading="Related Best-of-2026 guides"
        items={relatedGuides.map((item) => ({
          href: `/best/${item.slug}`,
          kicker: item.categoryLabel,
          title: item.title,
          summary: item.testedVerdict,
        }))}
      />

      <CuratedGuideLinks page={`/best/${guide.slug}`} />

      <OperatorFreeTools pageKey={`best:${guide.slug}`} />
      <MonetizationCta />
    </div>
  );
}
