import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import {
  HOMEPAGE_SPONSOR_URL,
  SPONSORED_LINK_REL,
} from "@/config/monetization";
import { TOOLS } from "@/data";
import {
  CapabilityPill,
  DeploymentBadge,
  FeaturedBadge,
  PricingBadge,
  ScoreBadge,
  SponsoredBadge,
} from "./Badges";

export function FeaturedSpotlight() {
  const makerTools = TOOLS.filter(
    (tool) =>
      tool.isMakerProduct ||
      tool.name.toLowerCase().includes("citecheck") ||
      tool.name.toLowerCase().includes("latex preflight"),
  ).slice(0, 2);

  return (
    <section
      aria-labelledby="featured-spotlight-heading"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
            Featured &amp; Sponsor Spotlight
          </p>
          <h2
            id="featured-spotlight-heading"
            className="mt-1 text-xl font-semibold tracking-tight text-ink-950"
          >
            Maker Utilities &amp; Open Homepage Sponsor Slot
          </h2>
        </div>
        <Link
          href="/submit"
          className="font-mono text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
        >
          Promote your tool →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {makerTools.map((tool) => (
          <article
            key={tool.slug}
            className="group flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-5 shadow-sm transition-all hover:border-ink-950/30 hover:shadow-md"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <FeaturedBadge label="Featured Maker" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                    {tool.category}
                  </span>
                </div>
                <ScoreBadge score={tool.testedScore} />
              </div>

              <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink-950 group-hover:text-indigo-600">
                <Link href={`/tools/${tool.slug}`}>{tool.name}</Link>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                {tool.tagline}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <PricingBadge
                  pricingModel={tool.pricingModel}
                  startingPrice={tool.startingPrice}
                />
                <DeploymentBadge deployment={tool.deployment} />
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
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
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-surface-200/80 pt-3.5">
              <span className="font-mono text-[11px] text-ink-500">
                Maker Disclosure · LabFlow Studio
              </span>
              <Link
                href={`/tools/${tool.slug}`}
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-950 transition-colors group-hover:text-indigo-600"
              >
                Inspect Review
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}

        {/* Open $99 Homepage Sponsor Spotlight Card */}
        <article className="flex flex-col justify-between rounded-lg border border-indigo-200/90 bg-gradient-to-b from-indigo-50/40 via-white to-white p-5 shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2">
              <SponsoredBadge label="Sponsored · Open Slot" />
              <span className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-800">
                $99 / 30 days
              </span>
            </div>

            <h3 className="mt-3 flex items-center gap-1.5 text-lg font-semibold tracking-tight text-ink-950">
              <Sparkles
                className="h-4 w-4 text-indigo-600"
                aria-hidden="true"
              />
              <span>Homepage Sponsor Spotlight</span>
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
              Put your STEM research tool, LaTeX utility, AI IDE, or MCP server
              above the directory for 30 days. Includes permanent Featured
              Listing status and 24-hour editorial onboarding.
            </p>

            <ul className="mt-3.5 space-y-1.5 text-xs text-ink-700">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span>Above-the-fold homepage card + category priority</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span>
                  Transparent <code className="font-mono">rel=&quot;sponsored&quot;</code>{" "}
                  disclosure
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span>Instant Creem checkout (VAT/invoice handled)</span>
              </li>
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-indigo-100 pt-3.5">
            <a
              href={HOMEPAGE_SPONSOR_URL}
              target="_blank"
              rel={SPONSORED_LINK_REL}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              <span>Book $99 Sponsor Slot</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/submit"
              className="inline-flex items-center justify-center rounded-md border border-surface-200 bg-white px-3 py-2 font-mono text-xs font-medium text-ink-700 transition-colors hover:border-ink-950/30 hover:text-ink-950"
            >
              All Tiers
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
