import Link from "next/link";
import {
  getAnswerBySlug,
  getBestGuideBySlug,
  getComparisonBySlug,
  getToolBySlug,
} from "@/data";

const HUBS = [
  {
    href: "/best",
    label: "Best-of-2026 guides",
    note: "Ranked shortlists for literature review, LaTeX, scraping, and coding agents.",
  },
  {
    href: "/answers",
    label: "AEO workflow answers",
    note: "Direct answers for citation checks, Markdown export, and MCP setup.",
  },
  {
    href: "/compare",
    label: "X vs Y comparisons",
    note: "Head-to-head specs for tools that solve the same research or developer job.",
  },
  {
    href: "/stack-finder",
    label: "Stack Finder",
    note: "Match a workflow, budget, and privacy constraint to a matching tool stack.",
  },
] as const;

export interface HubLinkItem {
  href: string;
  label: string;
  note: string;
}

export function HubLinks({
  current,
  heading = "Related directory indexes",
  links,
  id = "hub-links-heading",
}: {
  current?: string;
  heading?: string;
  links?: HubLinkItem[];
  id?: string;
}) {
  const items: readonly HubLinkItem[] = (links ?? HUBS).filter(
    (item) => item.href !== current,
  );
  if (!items.length) return null;
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2
        id={id}
        className="text-xl font-semibold tracking-tight text-ink-950"
      >
        {heading}
      </h2>
      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex h-full flex-col rounded-lg border border-surface-200 bg-white p-4 transition-colors hover:border-indigo-400"
            >
              <span className="text-sm font-semibold text-ink-950">
                {item.label}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-ink-700">
                {item.note}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Curated internal links between selected existing pages.
const RELATED_GUIDES: Record<
  string,
  { heading: string; links: { href: string; note: string }[] }
> = {
  "/": {
    "heading": "Guides and comparisons for researchers and developers",
    "links": [
      {
        "href": "/best/best-mcp-servers-for-coding-agents-2026",
        "note": "Choose MCP servers that give a coding agent access to repositories, documentation, and browsers."
      },
      {
        "href": "/compare/context7-vs-github-mcp",
        "note": "See how library documentation and GitHub repository access complement each other."
      },
      {
        "href": "/answers/best-ai-search-apis-for-rag-and-research-agents",
        "note": "Compare search APIs for giving research agents current web and scholarly sources."
      },
      {
        "href": "/compare/tavily-vs-exa",
        "note": "Compare real-time web search with semantic discovery of papers and code."
      },
      {
        "href": "/best/best-chrome-extensions-for-academic-citations-and-ai-math-2026",
        "note": "Compare browser extensions for managing academic citations and exporting equations."
      }
    ]
  },
  "/compare/context7-vs-github-mcp": {
    "heading": "More guides for connecting agents to external information",
    "links": [
      {
        "href": "/compare/tavily-vs-exa",
        "note": "Compare search APIs that can supply web results alongside library docs and repository context."
      },
      {
        "href": "/answers/best-ai-search-apis-for-rag-and-research-agents",
        "note": "Find search APIs for agents that need information beyond indexed documentation and GitHub."
      },
      {
        "href": "/methodology",
        "note": "See how LabBench Index compiles product information and discloses affiliate relationships."
      }
    ]
  },
  "/best/best-mcp-servers-for-coding-agents-2026": {
    "heading": "Related guides for agent search and retrieval",
    "links": [
      {
        "href": "/compare/tavily-vs-exa",
        "note": "Compare official search MCP servers for adding web and technical search to a coding agent."
      },
      {
        "href": "/answers/best-ai-search-apis-for-rag-and-research-agents",
        "note": "Compare search APIs for grounding agents with web pages and scholarly sources."
      },
      {
        "href": "/answers/best-mcp-servers-for-web-scraping-and-browser-automation-2026",
        "note": "Explore MCP servers dedicated to web scraping and browser automation."
      }
    ]
  },
  "/methodology": {
    "heading": "Examples of LabBench guides and comparisons",
    "links": [
      {
        "href": "/best/best-mcp-servers-for-coding-agents-2026",
        "note": "See how a best-of guide presents a set of MCP servers for coding agents."
      },
      {
        "href": "/compare/context7-vs-github-mcp",
        "note": "See how a developer comparison weighs two complementary MCP servers."
      },
      {
        "href": "/compare/tavily-vs-exa",
        "note": "See how a comparison presents pricing, deployment, and MCP support side by side."
      },
      {
        "href": "/best/best-chrome-extensions-for-academic-citations-and-ai-math-2026",
        "note": "See how an academic guide compares citation and math export extensions."
      },
      {
        "href": "/answers/best-ai-search-apis-for-rag-and-research-agents",
        "note": "See how a workflow answer compares search APIs for research agents."
      }
    ]
  },
  "/answers/best-ai-search-apis-for-rag-and-research-agents": {
    "heading": "Related guides for search and agent workflows",
    "links": [
      {
        "href": "/compare/tavily-vs-exa",
        "note": "Compare the two web search options discussed here in a direct head-to-head."
      },
      {
        "href": "/best/best-mcp-servers-for-coding-agents-2026",
        "note": "Find MCP servers for giving Claude Code, Cursor, and other coding agents additional context."
      },
      {
        "href": "/compare/context7-vs-github-mcp",
        "note": "Compare MCP servers for retrieving library documentation and working with GitHub repositories."
      },
      {
        "href": "/methodology",
        "note": "See how LabBench Index compiles product information and discloses affiliate relationships."
      }
    ]
  },
  "/compare/tavily-vs-exa": {
    "heading": "Related guides for connecting search to agents",
    "links": [
      {
        "href": "/best/best-mcp-servers-for-coding-agents-2026",
        "note": "See other MCP servers that coding agents can use alongside a search server."
      },
      {
        "href": "/compare/context7-vs-github-mcp",
        "note": "Compare documentation and repository MCP servers with the web search capabilities discussed here."
      },
      {
        "href": "/answers/best-mcp-servers-for-web-scraping-and-browser-automation-2026",
        "note": "Explore scraping and browser automation servers for retrieving page content after search."
      },
      {
        "href": "/methodology",
        "note": "See how LabBench Index compiles product information and discloses affiliate relationships."
      }
    ]
  },
  "/best/best-chrome-extensions-for-academic-citations-and-ai-math-2026": {
    "heading": "Related guides for finding and organizing references",
    "links": [
      {
        "href": "/tools/mendeley",
        "note": "Read about Mendeley as a reference manager for organizing papers and bibliographies."
      },
      {
        "href": "/answers/zotero-vs-paperpile-vs-mendeley-for-phd-thesis-writing",
        "note": "Compare reference managers for thesis writing before choosing a citation workflow."
      },
      {
        "href": "/answers/best-ai-search-apis-for-rag-and-research-agents",
        "note": "Find scholarly papers and other sources that you can then organize and cite."
      }
    ]
  }
};

function resolveLabel(href: string): string | undefined {
  if (href === "/methodology") return "Editorial methodology and disclosure";
  const [, section, slug] = href.split("/");
  if (!slug) return undefined;
  switch (section) {
    case "best":
      return getBestGuideBySlug(slug)?.title;
    case "compare":
      return getComparisonBySlug(slug)?.title;
    case "answers":
      return getAnswerBySlug(slug)?.question;
    case "tools":
      return getToolBySlug(slug)?.name;
    default:
      return undefined;
  }
}

export function CuratedGuideLinks({ page }: { page: string }) {
  const group = RELATED_GUIDES[page];
  if (!group) return null;
  const links = group.links.map(({ href, note }) => {
    const label = resolveLabel(href);
    if (!label) {
      throw new Error("Related guide target does not exist: " + href);
    }
    return { href, label, note };
  });
  return (
    <HubLinks
      current={page}
      heading={group.heading}
      links={links}
      id="curated-guide-links-heading"
    />
  );
}
