import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { SITE } from "@/config/site";
import { ANSWERS } from "@/data";
import { PillarBadge } from "@/components/Badges";
import { JsonLd } from "@/components/JsonLd";
import { UpdatedDate } from "@/components/UpdatedDate";
import { LISTING_DATES } from "@/lib/content-dates";
import {
  articleDatesJsonLd,
  breadcrumbJsonLd,
  collectionPageJsonLd,
  withDefaultSocialImage,
} from "@/lib/seo";

export const metadata: Metadata = withDefaultSocialImage({
  title: "AEO Scenario Answers — Direct STEM & Developer AI Guides",
  description:
    "Concise, evidence-backed 40–60 word direct answers and tested tool rubrics for STEM research writing, LaTeX, BibTeX, AI coding, and MCP workflow questions.",
  alternates: {
    canonical: "/answers",
  },
  openGraph: {
    title: `AEO Scenario Answers | ${SITE.name}`,
    description:
      "Concise, evidence-backed direct answers and tested tool rubrics for STEM research writing, LaTeX, citation verification, and MCP workflows.",
    url: `${SITE.url}/answers`,
  },
});

export default function AnswersIndexPage() {
  const stemAnswers = ANSWERS.filter((a) => a.pillar === "stem");
  const devAnswers = ANSWERS.filter((a) => a.pillar === "developer");
  const listedAnswers = [...stemAnswers, ...devAnswers];
  const dates = LISTING_DATES.answers;
  const collectionJsonLd = collectionPageJsonLd({
    name: "AEO Workflow Answers",
    description:
      "Concise, evidence-backed direct answers and tested tool rubrics for STEM research writing, LaTeX, citation verification, and MCP workflows.",
    url: `${SITE.url}/answers`,
    items: listedAnswers.map((answer) => ({
      name: answer.question,
      url: `${SITE.url}/answers/${answer.slug}`,
    })),
  });
  const crumbsJsonLd = breadcrumbJsonLd([
    { name: "Home", url: SITE.url },
    { name: "AEO Answers", url: `${SITE.url}/answers` },
  ]);
  const articleJsonLd = articleDatesJsonLd({
    headline: "AEO Workflow Answers",
    description:
      "Concise, evidence-backed direct answers and tested tool rubrics for STEM research writing, LaTeX, citation verification, and MCP workflows.",
    url: `${SITE.url}/answers`,
    datePublished: dates.datePublished,
    dateModified: dates.dateModified,
  });
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AEO Workflow Answers",
    numberOfItems: listedAnswers.length,
    itemListElement: listedAnswers.map((answer, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: answer.question,
      url: `${SITE.url}/answers/${answer.slug}`,
    })),
  };

  const renderGroup = (
    id: string,
    kicker: string,
    heading: string,
    items: typeof ANSWERS,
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
          {items.length} answers
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {items.map((answer) => (
          <article
            key={answer.slug}
            className="group flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-5 transition-all hover:border-ink-950/35 hover:shadow-sm"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <PillarBadge pillar={answer.pillar} />
                <span className="rounded border border-surface-200 bg-surface-50 px-2 py-0.5 font-mono text-[11px] text-ink-700">
                  {answer.topicTag}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink-950 group-hover:text-emerald-700">
                <Link href={`/answers/${answer.slug}`}>{answer.question}</Link>
              </h3>

              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-700">
                {answer.directAnswer}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-surface-200/80 pt-3">
              <span className="font-mono text-[11px] text-ink-500">
                {answer.recommendations.length} tested tools ·{" "}
                {answer.selectionRubric.length}-step rubric
              </span>
              <Link
                href={`/answers/${answer.slug}`}
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-950 group-hover:text-emerald-700"
              >
                Read Direct Answer
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={collectionJsonLd} />
      <JsonLd data={itemListJsonLd} />
      <JsonLd data={crumbsJsonLd} />
      <JsonLd data={articleJsonLd} />
      <header className="max-w-3xl">
        <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          Answer-Engine Optimized Guides
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          AEO Workflow Answers ({ANSWERS.length})
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-700">
          Every page opens with a concise 40–60 word direct answer backed by a
          hands-on tested tool matrix, real pricing/free-tier specs, and a
          reproducible selection rubric.
        </p>
        <div className="mt-3">
          <UpdatedDate
            datePublished={dates.datePublished}
            dateModified={dates.dateModified}
          />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-700">
          Need a ranked shortlist instead of a single answer? Browse the{" "}
          <Link href="/best" className="font-medium text-indigo-600 hover:underline">
            Best-of-2026 guides
          </Link>{" "}
          or build a stack in the{" "}
          <Link href="/stack-finder" className="font-medium text-indigo-600 hover:underline">
            Stack Finder
          </Link>
          .
        </p>
      </header>

      {renderGroup(
        "stem-answers",
        "Pillar 01",
        "STEM Research, LaTeX & Citation Workflows",
        stemAnswers,
      )}
      {renderGroup(
        "dev-answers",
        "Pillar 02",
        "Developer AI, Coding Agents & MCP Workflows",
        devAnswers,
      )}
    </div>
  );
}
