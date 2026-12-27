import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import { SITE } from "@/config/site";
import { withDefaultSocialImage } from "@/lib/seo";

export const metadata: Metadata = withDefaultSocialImage({
  title: "Submission Received — Next Steps",
  description:
    "Thank you for supporting LabBench Index. Send your tool URL, tagline, and Creem receipt to complete fast-track onboarding.",
  robots: {
    index: false,
    follow: true,
  },
});

export default function SubmitThanksPage() {
  const subject = encodeURIComponent(
    "LabBench Index Sponsored Listing Onboarding — [Tool Name]",
  );
  const body = encodeURIComponent(
    [
      "Creem Receipt / Order ID:",
      "Tool Name:",
      "Official Website URL:",
      "One-line Tagline:",
      "Primary Category:",
      "Pricing / Free Tier Highlights:",
      "Optional Discount Code or Trial Callout:",
    ].join("\n"),
  );

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-lg border border-surface-200 bg-white p-8 shadow-sm">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
          Checkout Confirmed
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
          Thank you for sponsoring LabBench Index
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
          To begin your 24–48 hour priority editorial review and publish your
          Featured or Homepage Sponsor placement, please email your tool details
          and Creem receipt to{" "}
          <a
            href={`mailto:${SITE.contactEmail}`}
            className="font-mono font-semibold text-indigo-600 hover:underline"
          >
            {SITE.contactEmail}
          </a>
          .
        </p>

        <div className="mt-6 rounded-md border border-surface-200 bg-surface-50 p-5">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-950">
            Include in your email
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-700">
            <li>1. Your Creem receipt or order ID</li>
            <li>2. Official tool URL and concise tagline</li>
            <li>
              3. Real pricing, free-tier limits, and LaTeX / Citation / MCP
              capabilities
            </li>
            <li>
              4. Optional discount code or extended trial note for readers
            </li>
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${SITE.contactEmail}?subject=${subject}&body=${body}`}
            className="inline-flex items-center gap-2 rounded-md bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send Details to {SITE.contactEmail}</span>
          </a>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-md border border-surface-200 bg-white px-4 py-2.5 font-mono text-xs font-medium text-ink-700 hover:border-ink-950/30 hover:text-ink-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Directory
          </Link>
        </div>
      </div>
    </div>
  );
}
