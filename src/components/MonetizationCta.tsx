import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  FEATURED_LISTING_URL,
  HOMEPAGE_SPONSOR_URL,
  SPONSORED_LINK_REL,
} from "@/config/monetization";

export function MonetizationCta() {
  return (
    <aside
      aria-label="Submit or Feature Your Tool"
      className="mt-10 rounded-xl border border-ink-950/15 bg-white p-6 shadow-sm"
    >
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div className="max-w-xl">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-700">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Building an AI, STEM, or MCP Tool?
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
              Sponsored Slots · Creem Checkout
            </span>
          </div>
          <h2 className="mt-2.5 text-lg font-semibold tracking-tight text-ink-950">
            Get Hands-On Tested &amp; Featured on LabBench Index
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
            Reach researchers, LaTeX authors, and AI engineers comparing tools
            with high purchase intent. Standard submissions are free; skip the
            queue with a permanent{" "}
            <span className="font-mono font-semibold text-ink-950">
              $49 Featured Listing
            </span>{" "}
            or a 30-day{" "}
            <span className="font-mono font-semibold text-ink-950">
              $99 Homepage Sponsor
            </span>{" "}
            card.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2.5">
          <a
            href={FEATURED_LISTING_URL}
            target="_blank"
            rel={SPONSORED_LINK_REL}
            className="inline-flex items-center gap-1.5 rounded-md bg-ink-950 px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Featured — $49
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={HOMEPAGE_SPONSOR_URL}
            target="_blank"
            rel={SPONSORED_LINK_REL}
            className="inline-flex items-center gap-1.5 rounded-md border border-emerald-600 bg-emerald-50 px-4 py-2.5 font-mono text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
          >
            Sponsor — $99
          </a>
          <Link
            href="/submit"
            className="inline-flex items-center gap-1 rounded-md border border-surface-200 bg-surface-50 px-3.5 py-2.5 font-mono text-xs font-semibold text-ink-900 transition-colors hover:border-ink-950/30 hover:bg-white"
          >
            Submit / Details
          </Link>
        </div>
      </div>
    </aside>
  );
}
