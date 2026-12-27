import { Suspense } from "react";
import type { Metadata } from "next";
import { SlidersHorizontal } from "lucide-react";
import { SITE } from "@/config/site";
import { BEST_GUIDES, COMPARISONS, TOOLS } from "@/data";
import { StackFinder } from "@/components/StackFinder";
import { MonetizationCta } from "@/components/MonetizationCta";
import { HubLinks } from "@/components/HubLinks";

export const metadata: Metadata = {
  title: "Interactive AI Research & Dev Stack Finder",
  description:
    "Build a custom, spec-verified STEM research or developer AI tool stack in 3 steps — matching your workflow, budget, local privacy constraints, LaTeX/citation needs, and MCP requirements.",
  alternates: {
    canonical: "/stack-finder",
  },
  openGraph: {
    title: `Interactive AI Research & Dev Stack Finder | ${SITE.name}`,
    description:
      "3-step interactive stack builder powered by live verified pricing, deployment, LaTeX, citation, and MCP specifications from LabBench Index.",
    url: `${SITE.url}/stack-finder`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Interactive AI Research & Dev Stack Finder | ${SITE.name}`,
    description:
      "Build a custom STEM research or developer AI tool stack in 3 steps with Markdown export.",
  },
};

export default function StackFinderPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-3xl">
        <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          Interactive Workflow Builder
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
          AI Research &amp; Dev Stack Finder
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-700">
          Select your primary workflow, budget or zero-upload privacy boundary,
          and technical requirements to assemble a tested, non-overlapping tool
          stack from {TOOLS.length} verified LabBench Index entries — complete
          with one-click Markdown export.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="rounded-lg border border-surface-200 bg-white p-8 font-mono text-xs text-ink-500">
            Loading Stack Finder…
          </div>
        }
      >
        <StackFinder
          tools={TOOLS}
          bestGuides={BEST_GUIDES}
          comparisons={COMPARISONS}
        />
      </Suspense>

      <HubLinks
        current="/stack-finder"
        heading="Check the ranked guides behind a generated stack"
      />

      <MonetizationCta />
    </div>
  );
}
