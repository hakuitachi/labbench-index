import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardCheck,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import { SITE } from "@/config/site";
import { TOOLS } from "@/data";
import { withDefaultSocialImage } from "@/lib/seo";
import { CuratedGuideLinks, HubLinks } from "@/components/HubLinks";

export const metadata: Metadata = withDefaultSocialImage({
  title: "Editorial Methodology & FTC Disclosure — LabBench Index",
  description:
    "How LabBench Index evaluates STEM research writing, LaTeX, citation, developer AI, and MCP tools on a 1–10 scale, plus our FTC affiliate and sponsorship disclosure.",
  alternates: {
    canonical: "/methodology",
  },
  openGraph: {
    title: `Editorial Methodology & FTC Disclosure | ${SITE.name}`,
    description:
      "Transparent 5-dimension scoring rubric, verification cadence, and FTC affiliate & sponsorship disclosure.",
    url: `${SITE.url}/methodology`,
  },
});

const RUBRIC_DIMENSIONS = [
  {
    name: "Verification Accuracy",
    weight: "25%",
    detail:
      "Does the tool ground claims in real DOIs, verifiable code diffs, or deterministic parsers? Hallucinated references, silent LaTeX breakage, or unverifiable summaries incur steep deductions.",
  },
  {
    name: "Free-Tier Utility",
    weight: "20%",
    detail:
      "Can a graduate student, researcher, or solo engineer accomplish meaningful work on the free or open-source tier without hitting an immediate paywall?",
  },
  {
    name: "STEM & MCP Integration",
    weight: "20%",
    detail:
      "First-class support for BibTeX/CSL, TeXLive/Overleaf, Zotero/Obsidian, Git workflows, and Model Context Protocol (MCP) servers or clients where relevant to the tool's category.",
  },
  {
    name: "Local & Privacy Control",
    weight: "15%",
    detail:
      "Availability of local execution, self-hosting, bring-your-own-key (BYOK), or explicit zero-training data retention policies for unpublished manuscripts and proprietary code.",
  },
  {
    name: "Pricing Transparency",
    weight: "20%",
    detail:
      "Clear public pricing pages, predictable credit/token metering, and honest disclosure of usage caps without hidden enterprise-only gates for core safety features.",
  },
] as const;

const SCORE_BANDS = [
  {
    range: "9.0 – 10.0",
    label: "Reference Grade",
    meaning:
      "Best-in-class accuracy, transparent pricing, and durable workflow integration we recommend by default.",
  },
  {
    range: "8.0 – 8.9",
    label: "Production Ready",
    meaning:
      "Strong everyday utility with clearly documented trade-offs (e.g., cloud-only lock-in or steeper paid tiers).",
  },
  {
    range: "7.0 – 7.9",
    label: "Solid with Caveats",
    meaning:
      "Useful for targeted niches or budgets, but requires manual verification or pairing with a second tool.",
  },
  {
    range: "Below 7.0",
    label: "Niche / Limited",
    meaning:
      "Narrowly applicable, restrictive free tier, or inconsistent output quality under realistic STEM/dev workloads.",
  },
] as const;

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header>
        <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
          <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Editorial Standards
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          Scoring Methodology &amp; FTC Disclosure
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-700">
          {SITE.name} lists {TOOLS.length} STEM and developer tools. Pricing and
          free-tier limits are compiled from official sources. Where a listing
          shows a 1.0–10.0 editorial rubric score, that score is an editorial
          rating, not a record of hands-on testing.
        </p>
      </header>

      {/* 5-Dimension Rubric */}
      <section aria-labelledby="rubric-dimensions-heading" className="mt-10">
        <h2
          id="rubric-dimensions-heading"
          className="text-2xl font-semibold tracking-tight text-ink-950"
        >
          1. How 1–10 Editorial Scores Are Calculated
        </h2>
        <div className="mt-4 space-y-3">
          {RUBRIC_DIMENSIONS.map((dim) => (
            <div
              key={dim.name}
              className="rounded-lg border border-surface-200 bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-ink-950">
                  {dim.name}
                </h3>
                <span className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-800">
                  Weight: {dim.weight}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">
                {dim.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Score Band Table */}
        <div className="mt-6 overflow-hidden rounded-lg border border-surface-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-surface-200 bg-surface-50">
                <th className="w-36 px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Score Band
                </th>
                <th className="w-44 px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Rating Tier
                </th>
                <th className="px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Interpretation
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200">
              {SCORE_BANDS.map((band) => (
                <tr key={band.range}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-ink-950">
                    {band.range}
                  </td>
                  <td className="px-4 py-3 font-medium text-ink-900">
                    {band.label}
                  </td>
                  <td className="px-4 py-3 text-xs leading-relaxed text-ink-700">
                    {band.meaning}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FTC Affiliate & Sponsorship Disclosure */}
      <section aria-labelledby="ftc-disclosure-heading" className="mt-12">
        <div className="rounded-lg border border-surface-200 bg-white p-6 sm:p-8">
          <h2
            id="ftc-disclosure-heading"
            className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-ink-950"
          >
            <ShieldAlert
              className="h-5 w-5 text-amber-600"
              aria-hidden="true"
            />
            2. FTC Affiliate, Maker &amp; Sponsorship Disclosure
          </h2>

          <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-700">
            <p>
              In accordance with the U.S. Federal Trade Commission (FTC) 16 CFR
              Part 255 guidelines, {SITE.name} discloses all commercial
              relationships clearly above relevant outbound links:
            </p>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-ink-950">
                    Affiliate Links:
                  </strong>{" "}
                  A subset of listed tools run verified affiliate programs.
                  Outbound links for active or eligible affiliate programs carry{" "}
                  <code className="rounded bg-surface-100 px-1 py-0.5 font-mono text-xs text-ink-900">
                    rel=&quot;sponsored noopener noreferrer&quot;
                  </code>{" "}
                  and an explicit disclosure notice above the link.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-ink-950">
                    Paid Featured &amp; Homepage Sponsor Slots:
                  </strong>{" "}
                  Tools may pay for priority review and labeled{" "}
                  <span className="font-mono text-ink-950">Sponsored</span>{" "}
                  placement via{" "}
                  <Link
                    href="/submit"
                    className="font-medium text-indigo-600 hover:underline"
                  >
                    /submit
                  </Link>
                  . Sponsorship never alters a tool&apos;s 1–10 editorial score,
                  pros/cons, or head-to-head comparison verdicts.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-ink-950">
                    Maker Utilities:
                  </strong>{" "}
                  Tools maintained by LabFlow Studio / Draft &amp; Ledger (such
                  as CiteCheck for BibTeX, LaTeX Preflight, and Booktabs Studio)
                  are explicitly labeled as{" "}
                  <span className="font-mono text-ink-950">Maker Product</span>.
                  Where a 1–10 editorial score is not backed by a test record, the
                  listing omits that score.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Update Cadence */}
      <section aria-labelledby="cadence-heading" className="mt-10">
        <div className="rounded-lg border border-surface-200 bg-white p-6">
          <h2
            id="cadence-heading"
            className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink-950"
          >
            <RefreshCw className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            3. Verification &amp; Update Cadence
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-700">
            Pricing tiers, free-tier quotas, and MCP compatibility shift
            frequently. Every tool profile, comparison matrix, and AEO answer
            displays a <code className="font-mono">lastVerified</code> date
            (currently{" "}
            <span className="font-mono font-semibold text-ink-950">
              {SITE.lastVerified}
            </span>
            ). Core categories are re-audited quarterly, and pricing or spec
            corrections reported to{" "}
            <a
              href={`mailto:${SITE.contactEmail}`}
              className="font-mono text-indigo-600 hover:underline"
            >
              {SITE.contactEmail}
            </a>{" "}
            are verified and patched within 5 business days.
          </p>
        </div>
      </section>

      <CuratedGuideLinks page="/methodology" />

      <HubLinks heading="Apply the rubric on guides, answers, and comparisons" />
    </div>
  );
}
