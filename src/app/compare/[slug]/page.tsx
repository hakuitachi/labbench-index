import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { SITE } from "@/config/site";
import { COMPARISONS, getComparisonBySlug, getToolBySlug } from "@/data";
import {
  CapabilityPill,
  DeploymentBadge,
  PillarBadge,
  PricingBadge,
  ScoreBadge,
} from "@/components/Badges";
import { JsonLd } from "@/components/JsonLd";
import { RelatedMakerTools } from "@/components/RelatedMakerTools";
import { MonetizationCta } from "@/components/MonetizationCta";
import { ConversionOffer } from "@/components/ConversionOffer";
import { getConversionOffers } from "@/lib/conversion-offers";
import { withDefaultSocialImage } from "@/lib/seo";
import { RelatedReading } from "@/components/RelatedReading";
import { CuratedGuideLinks } from "@/components/HubLinks";
import {
  getAnswersForComparison,
  getBestGuidesForComparison,
} from "@/lib/related-links";

interface CompareDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: CompareDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  if (!comparison) {
    return { title: "Comparison Not Found" };
  }

  return withDefaultSocialImage({
    title: comparison.title,
    description: comparison.metaDescription,
    alternates: {
      canonical: `/compare/${comparison.slug}`,
    },
    openGraph: {
      title: comparison.title,
      description: comparison.metaDescription,
      url: `${SITE.url}/compare/${comparison.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: comparison.title,
      description: comparison.metaDescription,
    },
  });
}

export default async function CompareDetailPage({
  params,
}: CompareDetailProps) {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  if (!comparison) {
    notFound();
  }

  const toolA = getToolBySlug(comparison.toolASlug);
  const toolB = getToolBySlug(comparison.toolBSlug);
  const toolAName = toolA?.name ?? comparison.toolASlug;
  const toolBName = toolB?.name ?? comparison.toolBSlug;
  const conversionOffers = getConversionOffers("compare", comparison.slug);
  const relatedGuides = getBestGuidesForComparison(comparison.slug, 2);
  const relatedAnswers = getAnswersForComparison(comparison.slug, 2);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: comparison.faqs.map((faq) => ({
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
        name: "Comparisons",
        item: `${SITE.url}/compare`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: comparison.title,
        item: `${SITE.url}/compare/${comparison.slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-500"
      >
        <Link
          href="/compare"
          className="inline-flex items-center gap-1 hover:text-ink-950 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All Comparisons
        </Link>
        <span>/</span>
        <span className="font-semibold text-ink-950">{comparison.title}</span>
      </nav>

      {/* Head-to-Head Hero */}
      <header className="rounded-lg border border-surface-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <PillarBadge pillar={comparison.pillar} />
          <span className="font-mono text-xs text-ink-500">
            Information dated {comparison.lastVerified}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          {comparison.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-700">
          {comparison.summary}
        </p>

        {/* Side-by-side Tool Summary Cards */}
        {toolA && toolB ? (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {[toolA, toolB].map((tool) => (
              <div
                key={tool.slug}
                className="flex flex-col justify-between rounded-lg border border-surface-200 bg-surface-50/70 p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                        {tool.category}
                      </p>
                      <h2 className="mt-0.5 text-lg font-semibold text-ink-950">
                        <Link
                          href={`/tools/${tool.slug}`}
                          className="hover:text-indigo-600 hover:underline"
                        >
                          {tool.name}
                        </Link>
                      </h2>
                    </div>
                    <ScoreBadge score={tool.testedScore} size="md" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-700">
                    {tool.tagline}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <PricingBadge
                      pricingModel={tool.pricingModel}
                      startingPrice={tool.startingPrice}
                    />
                    <DeploymentBadge deployment={tool.deployment} />
                  </div>
                </div>
                <div className="mt-4 border-t border-surface-200/80 pt-2.5">
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                  >
                    Full {tool.name} review
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </header>

      <ConversionOffer offers={conversionOffers} />

      {/* Full Spec Comparison Table */}
      <section aria-labelledby="spec-table-heading" className="mt-10">
        <h2
          id="spec-table-heading"
          className="text-xl font-semibold tracking-tight text-ink-950"
        >
          Full Specification Comparison
        </h2>

        <div className="mt-4 overflow-x-auto rounded-lg border border-surface-200 bg-white">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-surface-200 bg-surface-50">
                <th className="w-48 px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Dimension
                </th>
                <th className="px-4 py-3.5 font-semibold text-ink-950">
                  {toolAName}
                </th>
                <th className="px-4 py-3.5 font-semibold text-ink-950">
                  {toolBName}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200">
              {toolA && toolB ? (
                <>
                  {typeof toolA.testedScore === "number" ||
                  typeof toolB.testedScore === "number" ? (
                    <tr>
                      <th className="bg-surface-50/60 px-4 py-3 font-mono text-xs font-semibold text-ink-700">
                        Editorial Score
                      </th>
                      <td className="px-4 py-3">
                        {typeof toolA.testedScore === "number" ? (
                          <ScoreBadge score={toolA.testedScore} />
                        ) : (
                          <span className="font-mono text-xs text-ink-500">
                            No editorial score
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {typeof toolB.testedScore === "number" ? (
                          <ScoreBadge score={toolB.testedScore} />
                        ) : (
                          <span className="font-mono text-xs text-ink-500">
                            No editorial score
                          </span>
                        )}
                      </td>
                    </tr>
                  ) : null}
                  <tr>
                    <th className="bg-surface-50/60 px-4 py-3 font-mono text-xs font-semibold text-ink-700">
                      Pricing &amp; Starting Price
                    </th>
                    <td className="px-4 py-3">
                      <PricingBadge
                        pricingModel={toolA.pricingModel}
                        startingPrice={toolA.startingPrice}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <PricingBadge
                        pricingModel={toolB.pricingModel}
                        startingPrice={toolB.startingPrice}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-surface-50/60 px-4 py-3 font-mono text-xs font-semibold text-ink-700">
                      Free Tier
                    </th>
                    <td className="px-4 py-3 text-xs leading-relaxed text-ink-700">
                      {toolA.freeTierDetails}
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-ink-700">
                      {toolB.freeTierDetails}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-surface-50/60 px-4 py-3 font-mono text-xs font-semibold text-ink-700">
                      Deployment
                    </th>
                    <td className="px-4 py-3">
                      <DeploymentBadge deployment={toolA.deployment} />
                    </td>
                    <td className="px-4 py-3">
                      <DeploymentBadge deployment={toolB.deployment} />
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-surface-50/60 px-4 py-3 font-mono text-xs font-semibold text-ink-700">
                      LaTeX Support
                    </th>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <CapabilityPill
                          label="LaTeX"
                          supported={toolA.latexSupport.supported}
                        />
                        <p className="text-xs text-ink-700">
                          {toolA.latexSupport.note}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <CapabilityPill
                          label="LaTeX"
                          supported={toolB.latexSupport.supported}
                        />
                        <p className="text-xs text-ink-700">
                          {toolB.latexSupport.note}
                        </p>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-surface-50/60 px-4 py-3 font-mono text-xs font-semibold text-ink-700">
                      Citation Verification
                    </th>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <CapabilityPill
                          label="Citation"
                          supported={toolA.citationSupport.supported}
                        />
                        <p className="text-xs text-ink-700">
                          {toolA.citationSupport.note}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <CapabilityPill
                          label="Citation"
                          supported={toolB.citationSupport.supported}
                        />
                        <p className="text-xs text-ink-700">
                          {toolB.citationSupport.note}
                        </p>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-surface-50/60 px-4 py-3 font-mono text-xs font-semibold text-ink-700">
                      MCP Support
                    </th>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <CapabilityPill
                          label="MCP"
                          supported={toolA.mcpSupport.supported}
                        />
                        <p className="text-xs text-ink-700">
                          {toolA.mcpSupport.note}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <CapabilityPill
                          label="MCP"
                          supported={toolB.mcpSupport.supported}
                        />
                        <p className="text-xs text-ink-700">
                          {toolB.mcpSupport.note}
                        </p>
                      </div>
                    </td>
                  </tr>
                </>
              ) : null}

              {comparison.specRows.map((row, idx) => (
                <tr key={idx}>
                  <th className="bg-surface-50/60 px-4 py-3 font-mono text-xs font-semibold text-ink-700">
                    {row.dimension}
                  </th>
                  <td className="px-4 py-3 text-xs leading-relaxed text-ink-700">
                    {row.toolAValue}
                  </td>
                  <td className="px-4 py-3 text-xs leading-relaxed text-ink-700">
                    {row.toolBValue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Workflow Verdict: Choose A vs Choose B */}
      <section aria-labelledby="workflow-verdict-heading" className="mt-10">
        <h2
          id="workflow-verdict-heading"
          className="text-xl font-semibold tracking-tight text-ink-950"
        >
          Workflow Decision Matrix
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-lg border border-surface-200 bg-white p-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Choose {toolAName} if…
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-700">
              {comparison.chooseAIf.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-surface-200 bg-white p-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-700">
              Choose {toolBName} if…
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-700">
              {comparison.chooseBIf.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Editorial Verdict Callout */}
        <div className="mt-5 rounded-lg border-l-4 border-indigo-600 border-y border-r border-y-surface-200 border-r-surface-200 bg-white p-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-700">
            LabBench Editorial Verdict
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-900 sm:text-base">
            {comparison.verdict}
          </p>
          {comparison.slug === "tavily-vs-exa" ? (
            <p className="mt-3 text-sm leading-relaxed text-ink-700">
              If the next step is full-page Markdown for RAG, see the{" "}
              <Link
                href="/tools/firecrawl"
                className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-700"
              >
                Firecrawl profile
              </Link>
              . Tavily and Exa remain the search step; Firecrawl is the
              extraction step after you choose the URLs.
            </p>
          ) : null}
        </div>
      </section>

      {/* FAQs */}
      {comparison.faqs.length > 0 ? (
        <section aria-labelledby="compare-faqs-heading" className="mt-10">
          <h2
            id="compare-faqs-heading"
            className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink-950"
          >
            <HelpCircle className="h-5 w-5 text-ink-500" aria-hidden="true" />
            Frequently Asked Questions
          </h2>

          <dl className="mt-4 space-y-4">
            {comparison.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-surface-200 bg-white p-5"
              >
                <dt className="text-base font-semibold text-ink-950">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-700">
                  {faq.answer}
                  {comparison.slug === "tavily-vs-exa" &&
                  faq.question ===
                    "Can either API extract full page text, not just short snippets?" ? (
                    <>
                      {" "}
                      See the{" "}
                      <Link
                        href="/tools/firecrawl"
                        className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-700"
                      >
                        Firecrawl profile
                      </Link>
                      .
                    </>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <RelatedReading
        heading="Related guides and workflow answers"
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

      <CuratedGuideLinks page={`/compare/${comparison.slug}`} />

      <RelatedMakerTools slug={slug} />
      <MonetizationCta />
    </div>
  );
}
