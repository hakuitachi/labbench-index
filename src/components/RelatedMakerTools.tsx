import Link from "next/link";

type MakerLink = {
  href: string;
  label: string;
  note: string;
  external?: boolean;
};

const BY_SLUG: Record<string, MakerLink[]> = {
  "zotero-vs-paperpile": [
    {
      href: "/tools/citeguard",
      label: "CiteGuard",
      note: "Maker tool: browser-local BibTeX retraction and DOI audit on Google Scholar, arXiv, IEEE Xplore, and Overleaf.",
    },
  ],
  "zotero-vs-mendeley": [
    {
      href: "/tools/citeguard",
      label: "CiteGuard",
      note: "Maker tool: checks retractions, hallucinated DOIs, and stale arXiv records in the browser.",
    },
  ],
  "mathpix-vs-mineru": [
    {
      href: "/tools/texclip",
      label: "TeXClip",
      note: "Maker tool: exports ChatGPT, Claude, and Perplexity math to Word .docx, .tex, and Obsidian Markdown.",
    },
  ],
  "overleaf-vs-typst": [
    {
      href: "/tools/texclip",
      label: "TeXClip",
      note: "Maker tool: turns AI-chat equations and tables into Overleaf-ready .tex.",
    },
  ],
  "how-to-check-if-a-bibtex-citation-is-retracted-or-fake": [
    {
      href: "/tools/citeguard",
      label: "CiteGuard",
      note: "Maker tool for in-page retraction and DOI checks. Free single-paper audit; Pro $15 lifetime or $29/year.",
    },
  ],
  "best-ai-tools-for-latex-academic-papers-with-citation-verification": [
    {
      href: "/tools/citeguard",
      label: "CiteGuard",
      note: "Maker tool that audits BibTeX on Scholar, arXiv, IEEE Xplore, and Overleaf.",
    },
    {
      href: "/tools/texclip",
      label: "TeXClip",
      note: "Maker tool that exports AI-chat LaTeX into .tex, Word .docx, and Obsidian Markdown.",
    },
  ],
  "best-workflow-to-export-ai-latex-equations-cleanly": [
    {
      href: "/tools/texclip",
      label: "TeXClip",
      note: "Maker tool for full-thread export of ChatGPT, Claude, and Perplexity math. Free single-message copy; Pro $15 lifetime.",
    },
  ],
  "how-to-convert-pdf-equations-and-tables-to-latex": [
    {
      href: "/tools/texclip",
      label: "TeXClip",
      note: "Maker tool for AI-chat equation export, complementary to PDF OCR tools on this page.",
    },
  ],
};

export function RelatedMakerTools({ slug }: { slug: string }) {
  const links = BY_SLUG[slug];
  if (!links?.length) return null;

  return (
    <aside className="mt-10 rounded-lg border border-surface-200 bg-white p-6">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-700">
        Related maker tools · LabBench ecosystem
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ink-700">
        CiteGuard and TeXClip are maker products from the same operator as LabBench Index.
        Product site:{" "}
        <a
          href="https://citeflow-web-hub.vercel.app"
          className="font-medium text-indigo-700 underline decoration-indigo-200 underline-offset-2 hover:text-indigo-900"
          rel="noopener noreferrer"
        >
          citeflow-web-hub.vercel.app
        </a>
        .
      </p>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href} className="text-sm leading-relaxed text-ink-700">
            <Link
              href={link.href}
              className="font-semibold text-ink-950 underline decoration-surface-200 underline-offset-2 hover:text-indigo-700"
            >
              {link.label}
            </Link>
            <span> — {link.note}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
