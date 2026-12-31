/**
 * Stable publication and modification dates for /best and /answers pages.
 *
 * datePublished comes from the first git commit that introduced each slug
 * (all 2026-12-26) and from each record's lastVerified field.
 * dateModified is 2026-12-27 because this conversion and freshness update
 * changed those pages. Values are committed so Vercel shallow clones do not
 * need git history at build time.
 */

export interface ContentDates {
  datePublished: string;
  dateModified: string;
}

const PUBLISHED = "2026-12-26";
const MODIFIED = "2026-12-27";

const BEST_AND_ANSWER_SLUGS = [
  "best-ai-literature-review-tools-2026",
  "best-latex-editors-and-overleaf-alternatives-2026",
  "best-ai-citation-and-retraction-checkers-2026",
  "best-mcp-servers-for-coding-agents-2026",
  "best-local-offline-ai-coding-assistants-2026",
  "best-pdf-to-latex-and-math-ocr-tools-2026",
  "best-reference-managers-for-phd-and-ieee-2026",
  "best-ai-workflow-automation-tools-2026",
  "best-scientific-figure-and-diagram-tools-2026",
  "best-academic-writing-and-grammar-ai-tools-2026",
  "best-ai-voice-and-tts-apis-for-research-explainers-2026",
  "best-web-scraping-apis-for-ai-agents-and-rag-2026",
  "best-chrome-extensions-for-academic-citations-and-ai-math-2026",
  "best-elevenlabs-alternatives-for-developers-voice-agents-2026",
  "best-firecrawl-alternatives-for-llm-markdown-extraction-2026",
  "best-apify-alternatives-for-scheduled-web-scraping-2026",
  "best-consensus-alternatives-for-evidence-based-academic-search-2026",
  "best-ai-tools-for-latex-academic-papers-with-citation-verification",
  "best-ai-literature-review-tools-that-cite-real-papers",
  "how-to-check-if-a-bibtex-citation-is-retracted-or-fake",
  "how-to-convert-pdf-equations-and-tables-to-latex",
  "how-to-anonymize-latex-manuscript-for-double-blind-review",
  "free-ai-literature-review-tools-with-usable-free-tiers",
  "how-to-find-related-papers-from-one-seed-paper",
  "best-ai-grammar-and-paraphrasing-tools-for-stem-manuscripts",
  "overleaf-vs-typst-for-ieee-and-neurips-submissions",
  "best-ai-detectors-for-academic-editorial-screening",
  "best-mcp-servers-for-local-codebases-and-research-pdfs",
  "how-to-connect-an-mcp-server-to-claude-code-and-cursor",
  "n8n-vs-make-vs-zapier-for-ai-research-and-alert-workflows",
  "best-local-and-open-source-ai-coding-agents",
  "firecrawl-vs-apify-for-turning-docs-into-llm-markdown",
  "how-to-give-an-ai-coding-agent-access-to-zotero-and-papers",
  "best-ai-search-apis-for-rag-and-research-agents",
  "best-ai-app-builders-for-shipping-research-demos-fast",
  "how-to-build-a-custom-mcp-server-in-python-or-typescript",
  "best-workflow-to-export-ai-latex-equations-cleanly",
  "best-ai-tools-for-ieee-and-neurips-latex-papers",
  "best-free-bibtex-retraction-and-doi-audit-tools",
  "zotero-vs-paperpile-vs-mendeley-for-phd-thesis-writing",
  "how-to-convert-chatgpt-and-claude-math-to-word-and-latex",
  "best-local-offline-ai-tools-for-sensitive-lab-data",
  "how-to-upgrade-arxiv-preprint-citations-to-published-journal-bibtex",
  "best-ai-tools-for-systematic-reviews-and-meta-analyses",
  "how-to-fix-broken-capitalization-and-duplicate-keys-in-bibtex",
  "best-pdf-to-markdown-and-latex-parsers-for-multi-column-papers",
  "best-ai-writing-assistants-for-non-native-english-stem-authors",
  "best-mcp-servers-for-academic-literature-and-pdf-search",
  "best-ai-scraping-and-automation-stacks-for-researchers",
  "claude-code-vs-codex-cli-vs-aider-for-terminal-research-coding",
  "best-mcp-registries-and-directories-for-discovering-verified-servers",
  "how-to-automate-daily-arxiv-and-journal-alerts-with-n8n-or-make",
  "best-sandboxed-code-execution-tools-for-ai-research-agents",
  "best-open-source-agent-frameworks-for-multi-step-research-pipelines",
  "how-to-use-playwright-mcp-and-browserbase-for-authenticated-scraping",
  "best-ai-documentation-and-api-reference-platforms-for-dev-tools",
  "best-full-stack-deployment-platforms-for-ai-agent-backends",
  "best-ai-coding-agents-for-scientific-python-and-latex-2026",
  "best-ai-tools-for-reading-and-summarizing-stem-pdfs-2026",
  "best-ai-grant-writing-and-academic-editing-tools-2026",
  "best-mcp-servers-for-web-scraping-and-browser-automation-2026",
  "best-mcp-servers-for-financial-filings-and-procurement-data-2026",
  "best-mcp-servers-for-postgres-supabase-and-sqlite-databases-2026",
] as const;

const CORRECTED_ON = "2026-12-28";

const CORRECTED_SLUGS = new Set([
  "best-latex-editors-and-overleaf-alternatives-2026",
  "best-ai-citation-and-retraction-checkers-2026",
  "best-mcp-servers-for-coding-agents-2026",
  "best-scientific-figure-and-diagram-tools-2026",
  "best-ai-tools-for-latex-academic-papers-with-citation-verification",
  "how-to-check-if-a-bibtex-citation-is-retracted-or-fake",
  "how-to-anonymize-latex-manuscript-for-double-blind-review",
  "best-ai-detectors-for-academic-editorial-screening",
  "best-ai-tools-for-ieee-and-neurips-latex-papers",
  "best-free-bibtex-retraction-and-doi-audit-tools",
  "best-local-offline-ai-tools-for-sensitive-lab-data",
  "how-to-upgrade-arxiv-preprint-citations-to-published-journal-bibtex",
  "how-to-fix-broken-capitalization-and-duplicate-keys-in-bibtex",
  "best-ai-coding-agents-for-scientific-python-and-latex-2026",
  "best-ai-grant-writing-and-academic-editing-tools-2026",
]);

const DATES_BY_SLUG: Record<string, ContentDates> = Object.fromEntries(
  BEST_AND_ANSWER_SLUGS.map((slug) => [
    slug,
    {
      datePublished: PUBLISHED,
      dateModified: CORRECTED_SLUGS.has(slug) ? CORRECTED_ON : MODIFIED,
    },
  ]),
);

export const LISTING_DATES = {
  best: { datePublished: PUBLISHED, dateModified: MODIFIED },
  answers: { datePublished: PUBLISHED, dateModified: MODIFIED },
} as const;

export function getContentDates(slug: string): ContentDates {
  return (
    DATES_BY_SLUG[slug] ?? {
      datePublished: PUBLISHED,
      dateModified: MODIFIED,
    }
  );
}

export function formatDisplayDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
