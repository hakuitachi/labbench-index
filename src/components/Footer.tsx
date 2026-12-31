import Link from "next/link";
import { Mail, FileText, Map } from "lucide-react";
import { SITE } from "@/config/site";
import { ANSWERS, BEST_GUIDES, COMPARISONS, TOOLS } from "@/data";
import { EcosystemLinks } from "@/components/EcosystemLinks";

export function Footer() {
  const topComparisons = COMPARISONS.slice(0, 5);
  const topAnswers = ANSWERS.slice(0, 5);

  return (
    <footer className="mt-20 border-t border-surface-200 bg-white text-ink-700">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Editorial masthead & disclosure */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded bg-ink-950 font-mono text-[11px] font-bold text-white">
                LB
              </span>
              <span className="text-base font-semibold tracking-tight text-ink-950">
                {SITE.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ink-700">
              {SITE.tagline}. Pricing and free-tier limits for {TOOLS.length}{" "}
              tools across STEM literature, LaTeX, citations, AI coding, and MCP
              workflows are compiled from official sources.
            </p>
            <div className="rounded-md border border-surface-200 bg-surface-50 p-3.5 text-xs leading-relaxed text-ink-700">
              <span className="font-mono font-semibold uppercase tracking-wider text-ink-950">
                Disclosure:{" "}
              </span>
              Some outbound links may earn an affiliate commission or
              appear in clearly labeled{" "}
              <span className="font-mono text-ink-900">Sponsored</span>{" "}
              placements (<code className="font-mono">rel=&quot;sponsored&quot;</code>
              ). Editorial 1–10 scores are never for sale.{" "}
              <Link
                href="/methodology"
                className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-700"
              >
                Read full policy
              </Link>
              .
            </div>
            <div className="flex items-center gap-2 pt-1 text-xs text-ink-700">
              <Mail className="h-3.5 w-3.5 text-ink-500" aria-hidden="true" />
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="font-mono text-ink-900 hover:text-indigo-600 hover:underline"
              >
                {SITE.contactEmail}
              </a>
            </div>
          </div>

          {/* Pillars & Core Routes */}
          <div className="space-y-3 lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-950">
              Directory
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#directory"
                  className="hover:text-ink-950 hover:underline"
                >
                  All Listed Tools ({TOOLS.length})
                </Link>
              </li>
              <li>
                <Link
                  href="/best"
                  className="hover:text-ink-950 hover:underline"
                >
                  Best-of-2026 Guides ({BEST_GUIDES.length})
                </Link>
              </li>
              <li>
                <Link
                  href="/stack-finder"
                  className="font-medium text-emerald-700 hover:text-emerald-800 hover:underline"
                >
                  AI Stack Finder (Interactive)
                </Link>
              </li>
              <li>
                <Link
                  href="/#directory"
                  className="hover:text-ink-950 hover:underline"
                >
                  STEM &amp; Research Pillar
                </Link>
              </li>
              <li>
                <Link
                  href="/#directory"
                  className="hover:text-ink-950 hover:underline"
                >
                  Developer &amp; MCP Pillar
                </Link>
              </li>
              <li>
                <Link
                  href="/submit"
                  className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                >
                  Submit / Feature Tool
                </Link>
              </li>
              <li>
                <Link
                  href="/methodology"
                  className="hover:text-ink-950 hover:underline"
                >
                  Scoring Methodology
                </Link>
              </li>
            </ul>

            <div className="pt-3">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                Machine-Readable
              </h3>
              <ul className="mt-2 space-y-1.5 font-mono text-xs">
                <li>
                  <a
                    href="/llms.txt"
                    className="inline-flex items-center gap-1.5 text-ink-700 hover:text-indigo-600 hover:underline"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    /llms.txt
                  </a>
                </li>
                <li>
                  <a
                    href="/sitemap.xml"
                    className="inline-flex items-center gap-1.5 text-ink-700 hover:text-indigo-600 hover:underline"
                  >
                    <Map className="h-3.5 w-3.5" aria-hidden="true" />
                    /sitemap.xml
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Top Comparisons */}
          <div className="space-y-3 lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-950">
              Top Comparisons
            </h2>
            <ul className="space-y-2 text-sm">
              {topComparisons.map((comparison) => (
                <li key={comparison.slug}>
                  <Link
                    href={`/compare/${comparison.slug}`}
                    className="line-clamp-1 hover:text-ink-950 hover:underline"
                  >
                    {comparison.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/compare"
                  className="font-mono text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                >
                  View all {COMPARISONS.length} comparisons →
                </Link>
              </li>
            </ul>
          </div>

          {/* Top AEO Answers */}
          <div className="space-y-3 lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-950">
              Top AEO Answers
            </h2>
            <ul className="space-y-2 text-sm">
              {topAnswers.map((answer) => (
                <li key={answer.slug}>
                  <Link
                    href={`/answers/${answer.slug}`}
                    className="line-clamp-1 hover:text-ink-950 hover:underline"
                  >
                    {answer.question}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/answers"
                  className="font-mono text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                >
                  View all {ANSWERS.length} AEO answers →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <EcosystemLinks compact />

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-surface-200 pt-6 text-xs text-ink-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Pricing and free-tier
            notes dated{" "}
            <span className="font-mono text-ink-700">{SITE.lastVerified}</span>.
          </p>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <a
              href="https://www.toolpilot.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
            >
              <img
                src="/badges/toolpilot-featured-light.png"
                alt="ToolPilot"
                width={150}
                height={33}
                className="h-[33px] w-[150px]"
              />
            </a>
            <p className="font-mono text-[11px] text-ink-500">
              Zero pay-to-rank · Pricing and free-tier limits from official sources
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
