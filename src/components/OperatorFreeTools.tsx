import { ArrowUpRight } from "lucide-react";

type OperatorTool = {
  href: string;
  name: string;
  description: string;
};

const OPERATOR_TOOLS = {
  retractionAuditor: {
    href: "https://citeflow-web-hub.vercel.app/tools/bibtex-retraction-auditor",
    name: "BibTeX & DOI Retraction Auditor",
    description:
      "Free browser-local checker that flags retracted papers, 404 DOIs, outdated arXiv preprints, and unbraced title acronyms using Crossref and OpenAlex.",
  },
  arxivUpgrader: {
    href: "https://citeflow-web-hub.vercel.app/tools/arxiv-bibtex-upgrader",
    name: "Batch arXiv to Published BibTeX Upgrader",
    description:
      "Free browser-local tool that finds peer-reviewed CVPR, NeurIPS, ICML, ICLR, and IEEE versions of arXiv preprints and exports upgraded BibTeX while keeping cite keys.",
  },
  latexWordCleaner: {
    href: "https://citeflow-web-hub.vercel.app/tools/ai-latex-word-cleaner",
    name: "AI LaTeX, Markdown & Word Equation Cleaner",
    description:
      "Free browser-local cleaner that turns ChatGPT, Claude, and Perplexity math and Markdown tables into Word .docx, Overleaf .tex, and Obsidian Markdown.",
  },
  csvBooktabs: {
    href: "https://citeflow-web-hub.vercel.app/tools/csv-to-latex-booktabs",
    name: "CSV to LaTeX Booktabs Generator",
    description:
      "Free browser-local generator that converts CSV, Excel, Google Sheets, or Markdown tables into booktabs LaTeX with optional siunitx alignment.",
  },
  booktabsStudio: {
    href: "https://open-vsx.org/extension/draftledger/booktabs-studio",
    name: "Booktabs Studio",
    description:
      "Open VSX extension for VS Code and Cursor that converts CSV, TSV, Markdown, and JSON logs into local booktabs LaTeX tables.",
  },
} as const satisfies Record<string, OperatorTool>;

type OperatorToolId = keyof typeof OPERATOR_TOOLS;

const PAGE_TOOLS: Record<string, OperatorToolId[]> = {
  home: [
    "retractionAuditor",
    "arxivUpgrader",
    "latexWordCleaner",
    "csvBooktabs",
  ],
  "tools:gptzero": ["retractionAuditor", "arxivUpgrader"],
  "best:best-ai-literature-review-tools-2026": [
    "retractionAuditor",
    "arxivUpgrader",
  ],
  "answers:best-ai-literature-review-tools-that-cite-real-papers": [
    "retractionAuditor",
    "arxivUpgrader",
  ],
  "best:best-academic-writing-and-grammar-ai-tools-2026": [
    "latexWordCleaner",
    "csvBooktabs",
    "booktabsStudio",
  ],
  "answers:best-ai-grammar-and-paraphrasing-tools-for-stem-manuscripts": [
    "latexWordCleaner",
    "booktabsStudio",
  ],
};

export function OperatorFreeTools({ pageKey }: { pageKey: string }) {
  const ids = PAGE_TOOLS[pageKey];
  if (!ids?.length) return null;

  return (
    <section
      aria-labelledby={`operator-free-tools-${pageKey.replace(/[^a-z0-9]+/gi, "-")}`}
      className="mt-10 rounded-xl border border-surface-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
        Free tools from the LabBench Index operator
      </p>
      <h2
        id={`operator-free-tools-${pageKey.replace(/[^a-z0-9]+/gi, "-")}`}
        className="mt-1 text-lg font-semibold tracking-tight text-ink-950 sm:text-xl"
      >
        Specific maker tools for this workflow
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-700">
        These are products made by the operator of LabBench Index. Each link
        opens the specific free tool or plugin page, not a generic homepage.
      </p>
      <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {ids.map((id) => {
          const tool = OPERATOR_TOOLS[id];
          return (
            <li
              key={tool.href}
              className="rounded-lg border border-surface-200 bg-surface-50/70 p-4"
            >
              <a
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-1.5 text-sm font-semibold text-ink-950 hover:text-indigo-700 hover:underline"
              >
                <span>{tool.name}</span>
                <ArrowUpRight
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              </a>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-700">
                {tool.description} Product made by the operator of LabBench
                Index.
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
