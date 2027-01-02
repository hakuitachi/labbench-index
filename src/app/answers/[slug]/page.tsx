import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, HelpCircle, ListChecks } from "lucide-react";
import { SITE } from "@/config/site";
import { ANSWERS, getAnswerBySlug, getToolBySlug } from "@/data";
import {
  CapabilityPill,
  DeploymentBadge,
  PillarBadge,
  PricingBadge,
  ScoreBadge,
} from "@/components/Badges";
import { JsonLd } from "@/components/JsonLd";
import { RelatedMakerTools } from "@/components/RelatedMakerTools";
import { OperatorFreeTools } from "@/components/OperatorFreeTools";
import { MonetizationCta } from "@/components/MonetizationCta";
import { ConversionOffer } from "@/components/ConversionOffer";
import { UpdatedDate } from "@/components/UpdatedDate";
import { getConversionOffers } from "@/lib/conversion-offers";
import { getContentDates } from "@/lib/content-dates";
import { articleDatesJsonLd, withDefaultSocialImage } from "@/lib/seo";
import { RelatedReading } from "@/components/RelatedReading";
import { CuratedGuideLinks } from "@/components/HubLinks";
import {
  getBestGuidesForAnswer,
  getComparisonsForAnswer,
  getRelatedAnswers,
} from "@/lib/related-links";

interface AnswerDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ANSWERS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: AnswerDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const answer = getAnswerBySlug(slug);
  if (!answer) {
    return { title: "Answer Not Found" };
  }

  return withDefaultSocialImage({
    title: answer.question,
    description: answer.metaDescription,
    alternates: {
      canonical: `/answers/${answer.slug}`,
    },
    openGraph: {
      title: answer.question,
      description: answer.metaDescription,
      url: `${SITE.url}/answers/${answer.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: answer.question,
      description: answer.metaDescription,
    },
  });
}

export default async function AnswerDetailPage({ params }: AnswerDetailProps) {
  const { slug } = await params;
  const answer = getAnswerBySlug(slug);
  if (!answer) {
    notFound();
  }

  const dates = getContentDates(answer.slug);
  const conversionOffers = getConversionOffers("answers", answer.slug);
  const relatedGuides = getBestGuidesForAnswer(answer.slug, 2);
  const relatedAnswers = getRelatedAnswers(answer.slug, 3);
  const relatedComparisons = getComparisonsForAnswer(answer.slug, 2);
  const articleJsonLd = articleDatesJsonLd({
    headline: answer.question,
    description: answer.metaDescription,
    url: `${SITE.url}/answers/${answer.slug}`,
    datePublished: dates.datePublished,
    dateModified: dates.dateModified,
  });

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: answer.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer.directAnswer,
        },
      },
      ...answer.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    ],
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
        name: "AEO Answers",
        item: `${SITE.url}/answers`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: answer.question,
        item: `${SITE.url}/answers/${answer.slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={articleJsonLd} />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-500"
      >
        <Link
          href="/answers"
          className="inline-flex items-center gap-1 hover:text-ink-950 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All AEO Answers
        </Link>
        <span>/</span>
        <span>{answer.topicTag}</span>
      </nav>

      {/* Header + Prominent Direct Answer Callout */}
      <header>
        <div className="flex flex-wrap items-center gap-2.5">
          <PillarBadge pillar={answer.pillar} />
          <span className="rounded border border-surface-200 bg-white px-2 py-0.5 font-mono text-xs text-ink-700">
            {answer.topicTag}
          </span>
          <span className="font-mono text-xs text-ink-500">
            Information dated {answer.lastVerified}
          </span>
          <UpdatedDate
            datePublished={dates.datePublished}
            dateModified={dates.dateModified}
          />
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          {answer.question}
        </h1>

        {/* Prominent 40-60 word Direct Answer Box for instant readability & AEO */}
        <div
          role="region"
          aria-label="Direct Answer"
          className="mt-6 rounded-lg border-l-4 border-emerald-600 border-y border-r border-y-emerald-200/80 border-r-emerald-200/80 bg-white p-6 shadow-sm"
        >
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
            Direct Answer
          </p>
          <p className="mt-2 text-base font-medium leading-relaxed text-ink-950 sm:text-lg">
            {answer.directAnswer}
          </p>
        </div>
      </header>

      <ConversionOffer offers={conversionOffers} />

      {/* Tested Tools Comparison Table */}
      <section aria-labelledby="recommended-tools-heading" className="mt-10">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="recommended-tools-heading"
            className="text-xl font-semibold tracking-tight text-ink-950"
          >
            Tools Comparison ({answer.recommendations.length} Picks)
          </h2>
          <span className="font-mono text-xs text-ink-500">
            Specs &amp; caveats
          </span>
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border border-surface-200 bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-surface-200 bg-surface-50">
                <th className="px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Tool &amp; Role
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Pricing &amp; Free Tier
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Capabilities
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Why It Fits / Watch-Out
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 align-top">
              {answer.recommendations.map((rec) => {
                const tool = getToolBySlug(rec.toolSlug);
                return (
                  <tr key={rec.toolSlug} className="hover:bg-surface-50/40">
                    <td className="w-52 px-4 py-4">
                      {tool ? (
                        <div>
                          <div className="flex items-center gap-2">
                            <Link
                              href={`/tools/${tool.slug}`}
                              className="font-semibold text-ink-950 hover:text-indigo-600 hover:underline"
                            >
                              {tool.name}
                            </Link>
                            <ScoreBadge score={tool.testedScore} />
                          </div>
                          <p className="mt-1 font-mono text-[11px] font-medium text-indigo-700">
                            {rec.role}
                          </p>
                          <Link
                            href={`/tools/${tool.slug}`}
                            className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-ink-500 hover:text-ink-950"
                          >
                            Full review
                            <ArrowRight
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      ) : (
                        <div>
                          <p className="font-semibold text-ink-950">
                            {rec.toolSlug}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-indigo-700">
                            {rec.role}
                          </p>
                        </div>
                      )}
                    </td>

                    <td className="w-56 px-4 py-4">
                      {tool ? (
                        <div className="space-y-1.5">
                          <PricingBadge
                            pricingModel={tool.pricingModel}
                            startingPrice={tool.startingPrice}
                          />
                          {answer.slug ===
                            "best-ai-search-apis-for-rag-and-research-agents" &&
                          tool.slug === "firecrawl" ? null : (
                            <p className="text-xs leading-relaxed text-ink-700">
                              {tool.freeTierDetails}
                            </p>
                          )}
                        </div>
                      ) : (
                        <span className="font-mono text-xs text-ink-500">—</span>
                      )}
                    </td>

                    <td className="w-44 px-4 py-4">
                      {tool ? (
                        <div className="flex flex-wrap gap-1.5">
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
                      ) : (
                        <span className="font-mono text-xs text-ink-500">—</span>
                      )}
                    </td>

                    <td className="px-4 py-4 text-xs leading-relaxed">
                      <p className="text-ink-900">
                        <span className="font-mono font-semibold text-emerald-700">
                          Fits:{" "}
                        </span>
                        {rec.whyItFits}
                      </p>
                      <p className="mt-2 text-ink-700">
                        <span className="font-mono font-semibold text-amber-800">
                          Watch-out:{" "}
                        </span>
                        {rec.watchOut}
                      </p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Step-by-Step Selection Rubric */}
      <section aria-labelledby="rubric-heading" className="mt-10">
        <h2
          id="rubric-heading"
          className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink-950"
        >
          <ListChecks className="h-5 w-5 text-emerald-600" aria-hidden="true" />
          Step-by-Step Selection Rubric
        </h2>

        <ol className="mt-4 space-y-3">
          {answer.selectionRubric.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-4 rounded-lg border border-surface-200 bg-white p-5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-ink-950 bg-ink-950 font-mono text-xs font-semibold text-white">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink-950">
                  {item.step}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-700">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQs */}
      {answer.faqs.length > 0 ? (
        <section aria-labelledby="answer-faqs-heading" className="mt-10">
          <h2
            id="answer-faqs-heading"
            className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink-950"
          >
            <HelpCircle className="h-5 w-5 text-ink-500" aria-hidden="true" />
            Frequently Asked Questions
          </h2>

          <dl className="mt-4 space-y-4">
            {answer.faqs.map((faq, idx) => (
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
        heading="Related guides, answers, and comparisons"
        items={[
          ...relatedGuides.map((guide) => ({
            href: `/best/${guide.slug}`,
            kicker: "Best-of-2026 guide",
            title: guide.title,
            summary: guide.testedVerdict,
          })),
          ...relatedAnswers.map((item) => ({
            href: `/answers/${item.slug}`,
            kicker: `AEO answer · ${item.topicTag}`,
            title: item.question,
            summary: item.directAnswer,
          })),
          ...relatedComparisons.map((comparison) => ({
            href: `/compare/${comparison.slug}`,
            kicker: "Head-to-head comparison",
            title: comparison.title,
            summary: comparison.summary,
          })),
        ]}
      />

      <CuratedGuideLinks page={`/answers/${answer.slug}`} />

      <RelatedMakerTools slug={slug} />
      <OperatorFreeTools pageKey={`answers:${answer.slug}`} />
      <MonetizationCta />
    </div>
  );
}
