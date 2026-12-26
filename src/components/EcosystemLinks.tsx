import { ArrowUpRight, Wrench } from "lucide-react";

const ECOSYSTEM_SITES = [
  {
    name: "CiteFlow Web Hub",
    badge: "Browser-Local · Free Micro-Tools",
    url: "https://citeflow-web-hub.vercel.app",
    description:
      "Free browser-local BibTeX Retraction Auditor (Crossref + OpenAlex), AI LaTeX/Word Equation Cleaner, plus CiteGuard & TeXClip browser extensions.",
    cta: "Open CiteFlow Tools",
  },
  {
    name: "Draft & Ledger Free Tools",
    badge: "Zero Upload · No Sign-Up",
    url: "https://draftledger.store/tools",
    description:
      "Free browser-local BibTeX Syntax & Missing-DOI Checker and LaTeX Double-Blind Anonymization Checker — alongside CiteCheck & LaTeX Preflight IDE extensions.",
    cta: "Open Draft & Ledger Tools",
  },
] as const;

export function EcosystemLinks({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="mt-10 rounded-lg border border-surface-200 bg-surface-50 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
              Free Maker Tools Ecosystem · LabBench
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-700">
              100% browser-local utilities operated by the same maker behind LabBench Index.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {ECOSYSTEM_SITES.map((site) => (
              <a
                key={site.url}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-surface-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-ink-950 transition-colors hover:border-indigo-400 hover:text-indigo-700"
              >
                {site.name}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="maker-ecosystem-heading"
      className="mt-12 rounded-xl border border-surface-200 bg-white p-6 sm:p-7"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            Free Maker Tools Ecosystem
          </p>
          <h2
            id="maker-ecosystem-heading"
            className="mt-1 text-lg font-semibold tracking-tight text-ink-950 sm:text-xl"
          >
            Run Free Browser-Local BibTeX &amp; LaTeX Checks
          </h2>
        </div>
        <span className="font-mono text-[11px] text-ink-500">
          Maker Disclosure · Same operator as LabBench Index
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {ECOSYSTEM_SITES.map((site) => (
          <a
            key={site.url}
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-lg border border-surface-200 bg-surface-50/70 p-5 transition-all hover:border-indigo-400 hover:bg-white hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-ink-950 group-hover:text-indigo-700">
                  {site.name}
                </h3>
                <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-800">
                  {site.badge}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">
                {site.description}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-semibold text-indigo-700 group-hover:text-indigo-900">
              {site.cta}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
