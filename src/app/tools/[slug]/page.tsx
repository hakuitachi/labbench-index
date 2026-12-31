import type { Metadata } from "next";
import { DISCONTINUED_TOOLS, getDiscontinuedTool } from "@/data/discontinued-tools";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Scale,
  XCircle,
} from "lucide-react";
import { SITE } from "@/config/site";
import {
  getActiveAffiliateDisclosure,
  getOutboundUrl,
} from "@/config/affiliates";
import { SPONSORED_LINK_REL } from "@/config/monetization";
import {
  TOOLS,
  getComparisonsForTool,
  getRelatedTools,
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
import { EcosystemLinks } from "@/components/EcosystemLinks";
import { OperatorFreeTools } from "@/components/OperatorFreeTools";
import { EmbedBadgeBox } from "@/components/EmbedBadgeBox";
import { withDefaultSocialImage } from "@/lib/seo";
import { RelatedReading } from "@/components/RelatedReading";
import { getAnswersForTool, getBestGuidesForTool } from "@/lib/related-links";

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [...TOOLS.map((tool) => tool.slug), ...Object.keys(DISCONTINUED_TOOLS)].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const discontinued = getDiscontinuedTool(slug);
  if (discontinued) {
    const title = discontinued.name + " — Discontinued";
    const description =
      discontinued.name + " has been discontinued and is no longer available on Apify Store.";
    return withDefaultSocialImage({
      title,
      description,
      robots: { index: false, follow: true },
      alternates: { canonical: "/tools/" + slug },
      openGraph: {
        title,
        description,
        url: SITE.url + "/tools/" + slug,
        type: "article",
      },
      twitter: { card: "summary_large_image", title, description },
    });
  }
  const tool = getToolBySlug(slug);
  if (!tool) {
    return { title: "Tool Not Found" };
  }

  const title =
    typeof tool.testedScore === "number"
      ? `${tool.name} Review (${tool.testedScore.toFixed(1)}/10) — Pricing, Specs & Verdict`
      : `${tool.name} — Pricing, Specs & Features`;
  const description = `${tool.tagline} Pricing: ${tool.pricingModel} (${tool.startingPrice}). Deployment: ${tool.deployment}. LaTeX, citation, and MCP specs listed on LabBench Index.`;

  return withDefaultSocialImage({
    title,
    description,
    alternates: {
      canonical: `/tools/${tool.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE.url}/tools/${tool.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  });
}

export default async function ToolDetailPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const discontinued = getDiscontinuedTool(slug);
  if (discontinued) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="rounded-lg border border-surface-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
            Discontinued
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
            {discontinued.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-700">
            This Apify Actor was discontinued on December 31, 2026 and is no longer
            available. LabBench Index no longer lists or recommends it.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-indigo-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to the directory
          </Link>
        </header>
      </div>
    );
  }
  const tool = getToolBySlug(slug);
  if (!tool) {
    notFound();
  }

  const { url: outboundUrl, isAffiliateActive } = getOutboundUrl(
    tool.slug,
    tool.website,
    { allowPaperpalAffiliate: tool.slug === "paperpal" },
  );
  const useSponsoredRel =
    isAffiliateActive || tool.hasRecurringAffiliate || Boolean(tool.featured);

  const relatedComparisons = getComparisonsForTool(tool.slug);
  const relatedTools = getRelatedTools(tool, 4);
  const relatedGuides = getBestGuidesForTool(tool.slug, 3);
  const relatedAnswers = getAnswersForTool(tool.slug, 3);

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.tagline,
    applicationCategory: tool.category,
    operatingSystem:
      tool.deployment === "Cloud"
        ? "Web"
        : tool.deployment === "Local"
          ? "macOS, Linux, Windows"
          : "Web, macOS, Linux, Windows",
    url: tool.website,
    offers: {
      "@type": "Offer",
      price:
        tool.pricingModel === "Free" || tool.pricingModel === "Open Source"
          ? "0"
          : undefined,
      priceCurrency: "USD",
      description: `${tool.pricingModel} — ${tool.startingPrice}. Free tier: ${tool.freeTierDetails}`,
    },
    ...(typeof tool.testedScore === "number"
      ? {
          review: {
            "@type": "Review",
            author: {
              "@type": "Organization",
              name: SITE.name,
            },
            datePublished: tool.lastVerified,
            reviewBody: tool.testedVerdict,
            reviewRating: {
              "@type": "Rating",
              ratingValue: tool.testedScore.toFixed(1),
              bestRating: "10",
              worstRating: "1",
            },
          },
        }
      : {}),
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
        name: tool.category,
        item: `${SITE.url}/#directory`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: tool.name,
        item: `${SITE.url}/tools/${tool.slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={softwareJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-500"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1 hover:text-ink-950 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Directory
        </Link>
        <span>/</span>
        <span>{tool.category}</span>
        <span>/</span>
        <span className="font-semibold text-ink-950">{tool.name}</span>
      </nav>

      {/* Tool Masthead */}
      <header className="rounded-lg border border-surface-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <PillarBadge pillar={tool.pillar} />
          <span className="font-mono text-xs text-ink-500">
            {tool.category}
          </span>
          {tool.isMakerProduct ? (
            <FeaturedBadge label="Maker Product" />
          ) : tool.featured ? (
            <FeaturedBadge label="Featured" />
          ) : null}
          {tool.hasRecurringAffiliate || isAffiliateActive ? (
            <SponsoredBadge label="Affiliate Eligible" />
          ) : null}
        </div>

        <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
              {tool.name}
            </h1>
            <p className="mt-2.5 text-base leading-relaxed text-ink-700">
              {tool.tagline}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
            {typeof tool.testedScore === "number" ? (
              <>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-500">
                  Editorial Score
                </span>
                <ScoreBadge score={tool.testedScore} size="lg" />
              </>
            ) : (
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-500">
                Spec listing
              </span>
            )}
            <span className="font-mono text-[11px] text-ink-500">
              Information dated {tool.lastVerified}
            </span>
          </div>
        </div>

        {/* Spec Quick Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-surface-200 pt-5">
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

        {/* Explicit FTC Disclosure Notice above Outbound Link */}
        <div className="mt-6 rounded-md border border-surface-200 bg-surface-50 p-3.5 text-xs leading-relaxed text-ink-700">
          <div className="flex items-start gap-2">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-ink-500"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-ink-950">
                FTC Disclosure:{" "}
              </strong>
              {tool.isMakerProduct
                ? typeof tool.testedScore === "number"
                  ? `${tool.name} is an open/maker utility maintained by LabFlow Studio, the team behind LabBench Index. It is evaluated under the same public 1–10 rubric as every third-party tool.`
                  : `${tool.name} is made by the operator of LabBench Index (Draft & Ledger / LabFlow Studio). This page describes published product specs; it does not assign a 1–10 editorial score.`
                : isAffiliateActive
                  ? getActiveAffiliateDisclosure(tool.slug)
                  : tool.hasRecurringAffiliate
                    ? `${tool.name} operates a verified partner/affiliate program. Outbound links are tagged rel="sponsored" in accordance with FTC guidelines; our 1–10 editorial score is independent of partner status.`
                    : `LabBench Index is reader-supported. Outbound links go directly to ${tool.name}'s official website, and our 1–10 editorial scores are never influenced by commercial relationships.`}{" "}
              <Link
                href="/methodology"
                className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-700"
              >
                Editorial policy
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Outbound CTA */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={outboundUrl}
            target="_blank"
            rel={useSponsoredRel ? SPONSORED_LINK_REL : "noopener noreferrer"}
            className="inline-flex items-center gap-2 rounded-md bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-600"
          >
            <span>Visit Official Website</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <span className="font-mono text-xs text-ink-500">
            {new URL(tool.website).hostname.replace(/^www\./, "")}
          </span>
          {tool.additionalLinks?.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-surface-200 bg-white px-3 py-2 text-sm font-medium text-ink-950 hover:border-indigo-400 hover:text-indigo-700"
            >
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </header>

      {/* Tested Verdict + Best For */}
      <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-lg border-l-4 border-emerald-600 border-y border-r border-y-surface-200 border-r-surface-200 bg-white p-6 md:col-span-2">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
            {typeof tool.testedScore === "number"
              ? "LabBench Editorial Verdict"
              : "Product summary"}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-900 sm:text-base">
            {tool.testedVerdict}
          </p>
        </div>

        <div className="rounded-lg border border-surface-200 bg-white p-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-700">
            Best For
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-900">
            {tool.bestFor}
          </p>
        </div>
      </section>

      {/* Full Spec Matrix Table */}
      <section aria-labelledby="spec-matrix-heading" className="mt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <h2
            id="spec-matrix-heading"
            className="text-xl font-semibold tracking-tight text-ink-950"
          >
            Specification Matrix
          </h2>
          <span className="font-mono text-xs text-ink-500">
            Information dated {tool.lastVerified}
          </span>
        </div>

        <div className="overflow-hidden rounded-lg border border-surface-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <tbody className="divide-y divide-surface-200">
              <tr>
                <th className="w-44 bg-surface-50 px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-700 sm:w-56">
                  Pricing Model
                </th>
                <td className="px-4 py-3.5">
                  <PricingBadge pricingModel={tool.pricingModel} />
                </td>
              </tr>
              <tr>
                <th className="bg-surface-50 px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-700">
                  Starting Price
                </th>
                <td className="px-4 py-3.5 font-mono text-sm font-medium text-ink-950">
                  {tool.startingPrice}
                </td>
              </tr>
              <tr>
                <th className="bg-surface-50 px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-700">
                  Free Tier
                </th>
                <td className="px-4 py-3.5 text-ink-700">
                  {tool.freeTierDetails}
                </td>
              </tr>
              <tr>
                <th className="bg-surface-50 px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-700">
                  Deployment
                </th>
                <td className="px-4 py-3.5">
                  <DeploymentBadge deployment={tool.deployment} />
                </td>
              </tr>
              <tr>
                <th className="bg-surface-50 px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-700">
                  LaTeX Support
                </th>
                <td className="px-4 py-3.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <CapabilityPill
                      label="LaTeX"
                      supported={tool.latexSupport.supported}
                    />
                    <span className="text-ink-700">
                      {tool.latexSupport.note}
                    </span>
                  </div>
                </td>
              </tr>
              <tr>
                <th className="bg-surface-50 px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-700">
                  Citation Verification
                </th>
                <td className="px-4 py-3.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <CapabilityPill
                      label="Citation"
                      supported={tool.citationSupport.supported}
                    />
                    <span className="text-ink-700">
                      {tool.citationSupport.note}
                    </span>
                  </div>
                </td>
              </tr>
              <tr>
                <th className="bg-surface-50 px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-700">
                  MCP Support
                </th>
                <td className="px-4 py-3.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <CapabilityPill
                      label="MCP"
                      supported={tool.mcpSupport.supported}
                    />
                    <span className="text-ink-700">{tool.mcpSupport.note}</span>
                  </div>
                </td>
              </tr>
              <tr>
                <th className="bg-surface-50 px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-700">
                  Information dated
                </th>
                <td className="px-4 py-3.5 font-mono text-xs text-ink-700">
                  {tool.lastVerified}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Pros vs Honest Cons */}
      <section
        aria-labelledby="pros-cons-heading"
        className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        <h2 id="pros-cons-heading" className="sr-only">
          Pros and Honest Cons
        </h2>

        <div className="rounded-lg border border-surface-200 bg-white p-6">
          <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Strengths
          </h3>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-700">
            {tool.pros.map((pro, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-surface-200 bg-white p-6">
          <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-900">
            <XCircle className="h-4 w-4 text-rose-600" aria-hidden="true" />
            Honest Cons &amp; Caveats
          </h3>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-700">
            {tool.cons.map((con, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Comparisons */}
      {relatedComparisons.length > 0 ? (
        <section aria-labelledby="related-comparisons-heading" className="mt-10">
          <h2
            id="related-comparisons-heading"
            className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink-950"
          >
            <Scale className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            Head-to-Head Comparisons Featuring {tool.name}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedComparisons.map((comparison) => (
              <Link
                key={comparison.slug}
                href={`/compare/${comparison.slug}`}
                className="group rounded-lg border border-surface-200 bg-white p-5 transition-all hover:border-indigo-400 hover:shadow-sm"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-700">
                  X vs Y Comparison
                </p>
                <h3 className="mt-1.5 text-base font-semibold text-ink-950 group-hover:text-indigo-600">
                  {comparison.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-700">
                  {comparison.summary}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-950 group-hover:text-indigo-600">
                  Compare specs
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <RelatedReading
        heading={`Guides and answers that include ${tool.name}`}
        items={[
          ...relatedGuides.map((guide) => ({
            href: `/best/${guide.slug}`,
            kicker: "Best-of-2026 guide",
            title: guide.title,
            summary: guide.testedVerdict,
          })),
          ...relatedAnswers.map((answer) => ({
            href: `/answers/${answer.slug}`,
            kicker: `AEO answer · ${answer.topicTag}`,
            title: answer.question,
            summary: answer.directAnswer,
          })),
        ]}
      />

      <EmbedBadgeBox
        slug={tool.slug}
        toolName={tool.name}
        hasTestedScore={typeof tool.testedScore === "number"}
      />

      {/* Related Tools */}
      {relatedTools.length > 0 ? (
        <section aria-labelledby="related-tools-heading" className="mt-10">
          <div className="flex items-baseline justify-between">
            <h2
              id="related-tools-heading"
              className="text-xl font-semibold tracking-tight text-ink-950"
            >
              Related Tools
            </h2>
            <Link
              href="/#directory"
              className="font-mono text-xs font-medium text-indigo-600 hover:underline"
            >
              Full directory →
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedTools.map((rel) => (
              <Link
                key={rel.slug}
                href={`/tools/${rel.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-4 transition-all hover:border-ink-950/35 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-ink-950 group-hover:text-indigo-600">
                      {rel.name}
                    </h3>
                    <ScoreBadge score={rel.testedScore} />
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-700">
                    {rel.tagline}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <PricingBadge pricingModel={rel.pricingModel} />
                  <DeploymentBadge deployment={rel.deployment} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <OperatorFreeTools pageKey={`tools:${tool.slug}`} />
      <EcosystemLinks />
    </div>
  );
}
