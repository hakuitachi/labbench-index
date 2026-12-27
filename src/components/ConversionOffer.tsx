import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SPONSORED_LINK_REL } from "@/config/monetization";
import type { ConversionOffer as ConversionOfferData } from "@/lib/conversion-offers";
import { FeaturedBadge, SponsoredBadge } from "@/components/Badges";

export function ConversionOffer({
  offers,
}: {
  offers: ConversionOfferData[];
}) {
  if (!offers.length) return null;

  return (
    <aside
      aria-label="Recommended next step"
      className="mt-8 rounded-lg border border-surface-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-700">
        Recommended next step
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4">
        {offers.map((offer) => {
          const isAffiliate = offer.kind === "affiliate";
          return (
            <div
              key={offer.id}
              className="rounded-md border border-surface-200 bg-surface-50/70 p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                {isAffiliate ? (
                  <SponsoredBadge label="Affiliate" />
                ) : (
                  <FeaturedBadge label="Maker product" />
                )}
                {offer.priceLabel ? (
                  <span className="font-mono text-[11px] font-medium text-ink-700">
                    {offer.priceLabel}
                  </span>
                ) : null}
              </div>
              <h2 className="mt-2 text-base font-semibold tracking-tight text-ink-950">
                {offer.name}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                {offer.summary}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-500">
                {offer.disclosure}
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={offer.href}
                  target="_blank"
                  rel={
                    isAffiliate ? SPONSORED_LINK_REL : "noopener noreferrer"
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-md bg-ink-950 px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-indigo-600"
                >
                  {offer.ctaLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {offer.profilePath ? (
                  <Link
                    href={offer.profilePath}
                    className="inline-flex items-center justify-center gap-1 font-mono text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                  >
                    Read the LabBench profile
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
