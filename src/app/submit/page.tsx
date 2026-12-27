import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Mail,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { SITE } from "@/config/site";
import {
  FEATURED_LISTING_URL,
  HOMEPAGE_SPONSOR_URL,
  MONETIZATION_TIERS,
  SPONSORED_LINK_REL,
} from "@/config/monetization";
import { SponsoredBadge } from "@/components/Badges";
import { withDefaultSocialImage } from "@/lib/seo";

export const metadata: Metadata = withDefaultSocialImage({
  title: "Submit or Feature Your Tool — LabBench Index",
  description:
    "Submit a STEM research, LaTeX, developer AI, or MCP tool for free editorial review, or fast-track with a $49 Featured Listing or $99 30-day Homepage Sponsor slot.",
  alternates: {
    canonical: "/submit",
  },
  openGraph: {
    title: `Submit or Feature Your Tool | ${SITE.name}`,
    description:
      "Free standard submission, $49 Featured Listing (one-time), or $99 Homepage Sponsor (30-day spotlight) via Creem.",
    url: `${SITE.url}/submit`,
  },
});

export default function SubmitPage() {
  const mailtoSubject = encodeURIComponent(
    "LabBench Index Tool Submission — [Tool Name]",
  );
  const mailtoBody = encodeURIComponent(
    [
      "Tool Name:",
      "Official URL:",
      "One-line Tagline:",
      "Primary Pillar (STEM / Developer):",
      "Pricing Model & Free Tier Details:",
      "LaTeX / Citation / MCP Support Notes:",
    ].join("\n"),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700">
          Directory Submissions &amp; Sponsorships
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          Submit or Feature Your Tool on LabBench Index
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-700">
          Every listing is hands-on tested for real pricing, free-tier utility,
          deployment model, and LaTeX, citation, or MCP specs. Choose the free
          community queue or fast-track visibility with transparent sponsorship.
        </p>
      </header>

      {/* 3-Tier Pricing Grid */}
      <section
        aria-label="Submission tiers"
        className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3"
      >
        {/* Tier 1: Standard Free */}
        <article className="flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded border border-surface-200 bg-surface-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-700">
                {MONETIZATION_TIERS.free.badge}
              </span>
              <span className="font-mono text-xs text-ink-500">
                {MONETIZATION_TIERS.free.cadence}
              </span>
            </div>

            <h2 className="mt-4 text-xl font-semibold text-ink-950">
              {MONETIZATION_TIERS.free.name}
            </h2>
            <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-ink-950">
              {MONETIZATION_TIERS.free.priceLabel}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              {MONETIZATION_TIERS.free.description}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-surface-200 pt-5 text-sm text-ink-700">
              {MONETIZATION_TIERS.free.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 space-y-2.5">
            <a
              href={`mailto:${SITE.contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-ink-950 bg-white px-4 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-ink-950 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email Submission</span>
            </a>
            <a
              href={`${SITE.repoUrl}/issues/new`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-surface-200 bg-surface-50 px-4 py-2 font-mono text-xs font-medium text-ink-700 transition-colors hover:border-ink-950/30 hover:bg-white hover:text-ink-950"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open GitHub Issue</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>

        {/* Tier 2: $49 Featured Listing */}
        <article className="flex flex-col justify-between rounded-lg border-2 border-ink-950 bg-white p-6 shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-800">
                {MONETIZATION_TIERS.featured.badge}
              </span>
              <SponsoredBadge />
            </div>

            <h2 className="mt-4 text-xl font-semibold text-ink-950">
              {MONETIZATION_TIERS.featured.name}
            </h2>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-semibold tracking-tight text-ink-950">
                {MONETIZATION_TIERS.featured.priceLabel}
              </span>
              <span className="font-mono text-xs text-ink-500">
                {MONETIZATION_TIERS.featured.cadence}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              {MONETIZATION_TIERS.featured.description}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-surface-200 pt-5 text-sm text-ink-700">
              {MONETIZATION_TIERS.featured.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 space-y-2">
            <a
              href={FEATURED_LISTING_URL}
              target="_blank"
              rel={SPONSORED_LINK_REL}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-600"
            >
              <span>Checkout $49 via Creem</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="text-center font-mono text-[11px] text-ink-500">
              One-time · 48h priority editorial onboarding
            </p>
          </div>
        </article>

        {/* Tier 3: $99 Homepage Sponsor */}
        <article className="flex flex-col justify-between rounded-lg border border-indigo-200 bg-gradient-to-b from-indigo-50/40 via-white to-white p-6 shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                {MONETIZATION_TIERS.sponsor.badge}
              </span>
              <SponsoredBadge />
            </div>

            <h2 className="mt-4 text-xl font-semibold text-ink-950">
              {MONETIZATION_TIERS.sponsor.name}
            </h2>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-semibold tracking-tight text-ink-950">
                {MONETIZATION_TIERS.sponsor.priceLabel}
              </span>
              <span className="font-mono text-xs text-ink-500">
                {MONETIZATION_TIERS.sponsor.cadence}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              {MONETIZATION_TIERS.sponsor.description}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-indigo-100 pt-5 text-sm text-ink-700">
              {MONETIZATION_TIERS.sponsor.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 space-y-2">
            <a
              href={HOMEPAGE_SPONSOR_URL}
              target="_blank"
              rel={SPONSORED_LINK_REL}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              <span>Checkout $99 via Creem</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="text-center font-mono text-[11px] text-ink-500">
              30-day homepage spotlight + permanent Featured status
            </p>
          </div>
        </article>
      </section>

      {/* Editorial Policy & Creem VAT Disclosure Box */}
      <section
        aria-labelledby="editorial-policy-heading"
        className="mt-12 rounded-lg border border-surface-200 bg-white p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
          <div className="space-y-4">
            <h2
              id="editorial-policy-heading"
              className="text-lg font-semibold text-ink-950"
            >
              Editorial Independence, Link Policy &amp; Billing
            </h2>

            <div className="grid grid-cols-1 gap-6 text-sm leading-relaxed text-ink-700 md:grid-cols-2">
              <div className="space-y-2">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-950">
                  No Pay-to-Rank or Dofollow Promises
                </h3>
                <p>
                  All paid placements carry a visible{" "}
                  <span className="font-mono text-ink-950">Sponsored</span>{" "}
                  badge and{" "}
                  <code className="rounded bg-surface-100 px-1 py-0.5 font-mono text-xs text-ink-900">
                    rel=&quot;sponsored noopener noreferrer&quot;
                  </code>{" "}
                  in compliance with Google Search Spam Policies and FTC
                  endorsement rules. Sponsorship buys placement visibility and
                  fast-track review, never inflated 1–10 rubric scores.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-950">
                  Creem Merchant of Record &amp; VAT Note
                </h3>
                <p>
                  Paid checkouts are processed securely by{" "}
                  <strong className="font-semibold text-ink-950">Creem</strong>{" "}
                  (Store: LabFlow Studio), which acts as Merchant of Record and
                  automatically calculates applicable VAT, GST, or sales tax and
                  issues tax-compliant invoices. After checkout, email your tool
                  URL, tagline, and Creem receipt to{" "}
                  <a
                    href={`mailto:${SITE.contactEmail}`}
                    className="font-mono text-indigo-600 hover:underline"
                  >
                    {SITE.contactEmail}
                  </a>{" "}
                  (see{" "}
                  <Link
                    href="/submit/thanks"
                    className="font-medium text-indigo-600 hover:underline"
                  >
                    onboarding checklist
                  </Link>
                  ).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
