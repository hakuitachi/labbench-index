import { VERIFIED_RECURRING_AFFILIATES } from "@/config/affiliates";
import {
  MAKER_PAID_PRODUCTS,
  type MakerPaidProductSlug,
} from "@/config/maker-products";

export type ConversionOfferKind = "affiliate" | "maker";

export interface ConversionOffer {
  id: string;
  kind: ConversionOfferKind;
  name: string;
  summary: string;
  href: string;
  ctaLabel: string;
  priceLabel?: string;
  profilePath?: string;
  disclosure: string;
}

const FIRECRAWL_URL = VERIFIED_RECURRING_AFFILIATES.firecrawl.referralUrl;
const GPTZERO_URL = VERIFIED_RECURRING_AFFILIATES.gptzero.referralUrl;

if (!FIRECRAWL_URL || !GPTZERO_URL) {
  throw new Error("Approved Firecrawl and GPTZero referral URLs must be set.");
}

const AFFILIATE_OFFERS = {
  firecrawl: {
    id: "firecrawl",
    kind: "affiliate" as const,
    name: "Firecrawl",
    summary:
      "Web crawling and scraping API that converts documentation sites and web pages into clean Markdown and JSON for RAG, agents, and LLM pipelines.",
    href: FIRECRAWL_URL,
    ctaLabel: "Try Firecrawl",
    disclosure:
      "Affiliate link: LabBench Index may earn a commission if you subscribe to Firecrawl, at no extra cost to you.",
  },
  gptzero: {
    id: "gptzero",
    kind: "affiliate" as const,
    name: "GPTZero",
    summary:
      "Education-focused AI text detection with sentence highlighting and writing-history reports for academic integrity screening.",
    href: GPTZERO_URL,
    ctaLabel: "Try GPTZero",
    disclosure:
      "Affiliate link: LabBench Index may earn a commission if you subscribe to GPTZero, at no extra cost to you.",
  },
} as const;

function makerOffer(slug: MakerPaidProductSlug): ConversionOffer {
  const product = MAKER_PAID_PRODUCTS[slug];
  return {
    id: product.slug,
    kind: "maker",
    name: product.name,
    summary: product.summary,
    href: product.checkoutUrl,
    ctaLabel: product.checkoutLabel,
    priceLabel: product.priceLabel,
    profilePath: product.profilePath,
    disclosure: `${product.shortName} is a paid product from the LabBench Index maker. This checkout link goes to the site maker's own product.`,
  };
}

type OfferId = "firecrawl" | "gptzero" | MakerPaidProductSlug;

type OfferCopyOverride = Partial<
  Pick<ConversionOffer, "summary" | "priceLabel" | "profilePath" | "ctaLabel">
>;

/**
 * Page-specific card copy. Shared Firecrawl/GPTZero offer text stays unchanged
 * so other pages keep their current wording.
 */
const OFFER_OVERRIDES_BY_PAGE: Record<
  string,
  Partial<Record<OfferId, OfferCopyOverride>>
> = {
  "answers:best-ai-search-apis-for-rag-and-research-agents": {
    firecrawl: {
      summary:
        "After Tavily, Exa, or Semantic Scholar returns sources, Firecrawl turns the selected pages into Markdown for RAG. Official pricing effective 2026-12-21 lists 1,000 free credits per month, with no card required.",
      profilePath: "/tools/firecrawl",
    },
  },
  "compare:context7-vs-github-mcp": {
    firecrawl: {
      summary:
        "Context7 provides library documentation and GitHub MCP Server connects to repositories. As an optional addition, the Firecrawl MCP server lets a coding agent search the web and turn web pages into Markdown. Use it when the agent needs content from a general website. Compiled from official sources: https://docs.firecrawl.dev/mcp-server",
      profilePath: "/tools/firecrawl",
    },
  },
  "best:best-mcp-servers-for-coding-agents-2026": {
    firecrawl: {
      summary:
        "For coding agents that also need to read the web, the Firecrawl MCP server adds web search and scrapes web pages into Markdown. Consider it as an optional complement to the servers in this guide when your agent needs content from online documentation or other websites. Compiled from official sources: https://docs.firecrawl.dev/mcp-server",
      profilePath: "/tools/firecrawl",
    },
  },
  "compare:tavily-vs-exa": {
    firecrawl: {
      summary:
        "Tavily and Exa are search APIs. If you then need the full page as Markdown for RAG, Firecrawl extracts that page content after the search step.",
      profilePath: "/tools/firecrawl",
    },
  },
};

/**
 * Topic-matched conversion entries only. Pages omitted here stay without a
 * new affiliate or paid card.
 */
const OFFERS_BY_PAGE: Record<string, OfferId[]> = {
  // Best-of guides
  "best:best-mcp-servers-for-coding-agents-2026": ["firecrawl"],
  "best:best-latex-editors-and-overleaf-alternatives-2026": ["booktabs-studio"],
  "best:best-ai-citation-and-retraction-checkers-2026": ["citeguard"],
  "best:best-pdf-to-latex-and-math-ocr-tools-2026": ["texclip"],
  "best:best-reference-managers-for-phd-and-ieee-2026": ["citeguard"],
  "best:best-ai-workflow-automation-tools-2026": ["firecrawl"],
  "best:best-scientific-figure-and-diagram-tools-2026": ["booktabs-studio"],
  "best:best-academic-writing-and-grammar-ai-tools-2026": [
    "complete-academic-publishing-bundle",
  ],
  "best:best-web-scraping-apis-for-ai-agents-and-rag-2026": ["firecrawl"],
  "best:best-chrome-extensions-for-academic-citations-and-ai-math-2026": [
    "citeguard",
    "texclip",
  ],
  "best:best-firecrawl-alternatives-for-llm-markdown-extraction-2026": [
    "firecrawl",
  ],
  "best:best-apify-alternatives-for-scheduled-web-scraping-2026": ["firecrawl"],
  "best:best-consensus-alternatives-for-evidence-based-academic-search-2026": [
    "citeguard",
  ],

  // AEO answers
  "answers:best-ai-tools-for-latex-academic-papers-with-citation-verification": [
    "citeguard",
    "booktabs-studio",
  ],
  "answers:how-to-check-if-a-bibtex-citation-is-retracted-or-fake": ["citeguard"],
  "answers:how-to-convert-pdf-equations-and-tables-to-latex": [
    "texclip",
    "booktabs-studio",
  ],
  "answers:best-ai-detectors-for-academic-editorial-screening": ["gptzero"],
  "answers:n8n-vs-make-vs-zapier-for-ai-research-and-alert-workflows": [
    "firecrawl",
  ],
  "answers:firecrawl-vs-apify-for-turning-docs-into-llm-markdown": ["firecrawl"],
  "answers:best-ai-search-apis-for-rag-and-research-agents": ["firecrawl"],
  "answers:best-workflow-to-export-ai-latex-equations-cleanly": ["texclip"],
  "answers:best-ai-tools-for-ieee-and-neurips-latex-papers": [
    "booktabs-studio",
    "citeguard",
  ],
  "answers:best-free-bibtex-retraction-and-doi-audit-tools": ["citeguard"],
  "answers:zotero-vs-paperpile-vs-mendeley-for-phd-thesis-writing": [
    "citeguard",
    "complete-academic-publishing-bundle",
  ],
  "answers:how-to-convert-chatgpt-and-claude-math-to-word-and-latex": ["texclip"],
  "answers:how-to-upgrade-arxiv-preprint-citations-to-published-journal-bibtex": [
    "citeguard",
  ],
  "answers:how-to-fix-broken-capitalization-and-duplicate-keys-in-bibtex": [
    "citeguard",
  ],
  "answers:best-pdf-to-markdown-and-latex-parsers-for-multi-column-papers": [
    "texclip",
  ],
  "answers:best-ai-scraping-and-automation-stacks-for-researchers": ["firecrawl"],
  "answers:how-to-use-playwright-mcp-and-browserbase-for-authenticated-scraping":
    ["firecrawl"],
  "answers:best-ai-coding-agents-for-scientific-python-and-latex-2026": [
    "worktree-workbench",
    "booktabs-studio",
  ],
  "answers:best-ai-grant-writing-and-academic-editing-tools-2026": [
    "complete-academic-publishing-bundle",
  ],
  "answers:best-mcp-servers-for-web-scraping-and-browser-automation-2026": [
    "firecrawl",
  ],
  "answers:how-to-give-an-ai-coding-agent-access-to-zotero-and-papers": [
    "citeguard",
  ],
  "answers:best-ai-literature-review-tools-that-cite-real-papers": ["citeguard"],

  // Comparisons
  "compare:originality-ai-vs-gptzero": ["gptzero"],
  "compare:turnitin-vs-ithenticate": ["citeguard"],
  "compare:firecrawl-vs-apify": ["firecrawl"],
  "compare:firecrawl-vs-tavily": ["firecrawl"],
  "compare:context7-vs-github-mcp": ["firecrawl"],
  "compare:tavily-vs-exa": ["firecrawl"],
  "compare:citeguard-vs-citecheck-bibtex": ["citeguard"],
  "compare:texclip-vs-mathpix": ["texclip"],
  "compare:mathpix-vs-mineru": ["texclip"],
  "compare:zotero-vs-paperpile": ["citeguard"],
  "compare:zotero-vs-mendeley": ["citeguard"],
  "compare:zotero-vs-endnote": ["citeguard"],
  "compare:scite-vs-elicit": ["citeguard"],
  "compare:scite-vs-connected-papers": ["citeguard"],
};

function resolveOffer(id: OfferId, pageKey?: string): ConversionOffer {
  const base =
    id === "firecrawl" || id === "gptzero"
      ? AFFILIATE_OFFERS[id]
      : makerOffer(id);
  const override = pageKey ? OFFER_OVERRIDES_BY_PAGE[pageKey]?.[id] : undefined;
  return override ? { ...base, ...override } : base;
}

export function getConversionOffers(
  section: "best" | "answers" | "compare",
  slug: string,
): ConversionOffer[] {
  const pageKey = `${section}:${slug}`;
  const ids = OFFERS_BY_PAGE[pageKey];
  if (!ids?.length) return [];
  return ids.map((id) => resolveOffer(id, pageKey));
}

export function listConversionPages(): Array<{
  section: "best" | "answers" | "compare";
  slug: string;
  offers: ConversionOffer[];
}> {
  return Object.entries(OFFERS_BY_PAGE).map(([key, ids]) => {
    const [section, slug] = key.split(":") as [
      "best" | "answers" | "compare",
      string,
    ];
    return { section, slug, offers: ids.map((id) => resolveOffer(id, key)) };
  });
}
