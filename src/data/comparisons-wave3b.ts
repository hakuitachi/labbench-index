import type { ComparisonPage } from "@/types/directory";

export const COMPARISONS_WAVE3B: ComparisonPage[] = [
  {
    slug: "n8n-vs-activepieces",
    title: "n8n vs Activepieces: Which Open-Source AI Workflow Engine Is Better?",
    metaDescription:
      "Head-to-head comparison of n8n and Activepieces: Sustainable Use License vs MIT, Docker RAM footprint, AI Agent & MCP nodes, and self-hosted vs cloud pricing.",
    pillar: "developer",
    toolASlug: "n8n",
    toolBSlug: "activepieces",
    summary:
      "n8n leads in complex branching, LangChain-powered AI Agent nodes, and ecosystem maturity under its Sustainable Use License, while Activepieces offers a permissive MIT core, lighter Docker footprint, and simpler TypeScript piece authoring for SaaS embedding.",
    specRows: [
      {
        dimension: "License",
        toolAValue: "Sustainable Use License (fair-code; self-host free for internal use, commercial embedding restricted)",
        toolBValue: "MIT License for Community Edition (permissive for commercial use and white-label embedding)",
      },
      {
        dimension: "Docker RAM Footprint",
        toolAValue: "~300–512 MB idle; 1–2 GB recommended under concurrent AI/loop executions",
        toolBValue: "~200–350 MB idle; lightweight Node.js + Postgres/Redis stack scales cleanly on modest VPS",
      },
      {
        dimension: "AI Agent & MCP Nodes",
        toolAValue: "Deep native AI Agent, vector store, memory, LangChain sub-nodes, plus MCP Client & MCP Server Trigger nodes",
        toolBValue: "Built-in AI Copilot, Universal AI piece, and MCP server exposure per flow/piece; simpler agent graph primitives",
      },
      {
        dimension: "Self-Hosted Pricing",
        toolAValue: "Free Community Edition on a $5–$10/mo VPS; Enterprise features (SSO, Git sync) require paid license",
        toolBValue: "Free MIT Community Edition; paid Enterprise/Embedded plans for multi-tenant white-labeling and RBAC",
      },
      {
        dimension: "Cloud Pricing",
        toolAValue: "Starter from ~$24/mo (2,500 workflow executions — unlimited steps per execution)",
        toolBValue: "Free tier (1,000 tasks/mo); Pro from ~$10–$25/mo depending on active flows and task volume",
      },
      {
        dimension: "Custom Code & Extensions",
        toolAValue: "Inline JavaScript & Python Code nodes; 400+ integrations plus custom npm packages in self-hosted mode",
        toolBValue: "Clean TypeScript 'Pieces' framework with npm support; 250+ community and official pieces",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Multi-step AI agent pipelines, high-volume loops, and complex JSON/webhook orchestration",
        toolBValue: "MIT-licensed SaaS workflow embedding, lightweight self-hosted automations, and clean no-code onboarding",
      },
    ],
    chooseAIf: [
      "You are building sophisticated multi-agent LLM pipelines with memory, vector stores, tool-calling loops, and native MCP Client/Server nodes.",
      "You run high-volume workflows with 20+ steps per run where n8n's per-execution cloud billing or unlimited self-hosted loops save hundreds per month.",
      "You need deep data-transformation nodes, inline Python/JS execution, and the broadest self-hosted community template library.",
    ],
    chooseBIf: [
      "You require a true MIT-licensed workflow engine that you can modify, redistribute, or embed inside a commercial SaaS product without fair-code restrictions.",
      "You want a cleaner, Zapier-like visual onboarding experience for non-technical teammates alongside TypeScript piece authoring for engineers.",
      "You are deploying on a minimal VPS where a lighter container footprint and straightforward MCP exposure of SaaS pieces are top priorities.",
    ],
    verdict:
      "Choose n8n for heavy-duty AI agent orchestration, complex branching, and internal lab or engineering automations where its mature LangChain and MCP node ecosystem shines. Choose Activepieces when permissive MIT licensing, white-label SaaS embedding, or a lighter, simpler no-code UX matters more than advanced agent graph depth.",
    faqs: [
      {
        question: "Why does n8n's Sustainable Use License matter compared to Activepieces' MIT license?",
        answer:
          "n8n's Sustainable Use License allows free self-hosting for internal business or research operations, but prohibits reselling n8n as a hosted automation product or embedding it into commercial multi-tenant SaaS without an Enterprise agreement. Activepieces' MIT Community Edition permits commercial redistribution and customization.",
      },
      {
        question: "Which is cheaper at 10,000 AI workflow runs per month?",
        answer:
          "Both are effectively $5–$20/month in VPS hosting when self-hosted. On managed cloud, n8n charges per workflow execution regardless of how many AI or loop nodes run inside it, whereas task-based plans can multiply rapidly if each run loops over 10 items.",
      },
      {
        question: "Do both n8n and Activepieces support MCP?",
        answer:
          "Yes. n8n provides both an MCP Client Tool node (so n8n AI Agents can call external MCP servers) and an MCP Server Trigger node (exposing n8n workflows to Claude or Cursor). Activepieces lets you expose connected pieces and flows directly as MCP tools for AI clients.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "consensus-vs-undermind",
    title: "Consensus vs Undermind: Instant Evidence Synthesis vs Deep Recursive Search",
    metaDescription:
      "Side-by-side comparison of Consensus and Undermind for STEM literature review: Consensus Meter speed vs multi-round recursive citation search, pricing, and BibTeX workflows.",
    pillar: "stem",
    toolASlug: "consensus",
    toolBSlug: "undermind",
    summary:
      "Consensus delivers near-instant evidence synthesis and a directional Consensus Meter for empirical questions, while Undermind spends several minutes running multi-round recursive citation searches to uncover obscure papers that keyword queries miss.",
    specRows: [
      {
        dimension: "Search Architecture",
        toolAValue: "Fast semantic & hybrid search over Semantic Scholar + PubMed with Study Snapshot & Consensus Meter",
        toolBValue: "Autonomous multi-round agentic search that iteratively refines queries and follows citation graphs",
      },
      {
        dimension: "Query Latency",
        toolAValue: "Ranked papers, Study Snapshots, and Consensus Meter breakdown from a single-pass search",
        toolBValue: "A slower deep report that evaluates many candidate abstracts and references",
      },
      {
        dimension: "Free Tier & Quota",
        toolAValue: "Unlimited basic searches; limited monthly Pro analyses and Consensus Meter credits",
        toolBValue: "Limited free deep-search reports per month (typically 1–3 starter reports) before paid upgrade",
      },
      {
        dimension: "Paid Pricing",
        toolAValue: "Premium from ~$11.99/mo (annual); higher tiers for deeper synthesis",
        toolBValue: "Paid plans from ~$16–$20/mo for higher monthly deep-search report quotas",
      },
      {
        dimension: "Recall on Niche STEM Topics",
        toolAValue: "Strong for mainstream biomedical, clinical, and empirical questions; can miss narrow technical subfields",
        toolBValue: "Exceptional recall for multi-constraint engineering, ML, and physics queries via iterative citation traversal",
      },
      {
        dimension: "BibTeX & Citation Verification",
        toolAValue: "BibTeX/RIS export per paper; pair with CiteGuard or CiteCheck for BibTeX for DOI audits",
        toolBValue: "Structured reference lists with DOIs and relevance scores; export and verify via Zotero + CiteGuard",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Rapidly checking whether peer-reviewed evidence supports a specific empirical claim",
        toolBValue: "Exhaustive related-work discovery when missing a single prior paper could sink a manuscript or grant",
      },
    ],
    chooseAIf: [
      "You want answers in seconds with a visual Yes/Possibly/No Consensus Meter and study-design filters (RCT, meta-analysis, cohort).",
      "You run dozens of quick daily literature checks and need unlimited free basic searches without waiting 5 minutes per prompt.",
      "Your research sits in biomedicine, psychology, public health, or empirical sciences where directional consensus matters.",
    ],
    chooseBIf: [
      "You have a complex, multi-constraint research problem (e.g., a specific algorithm, material property, or experimental regime) where standard keyword search fails.",
      "You are writing a PhD thesis, NeurIPS/IEEE related-work section, or patent/grant prior-art review where high recall beats instant speed.",
      "You are willing to wait longer for an agent to read candidate abstracts, chase citations, and rank the most relevant papers.",
    ],
    verdict:
      "Consensus and Undermind complement rather than replace each other: use Consensus for fast, everyday empirical sanity checks and evidence direction, and run Undermind when you need exhaustive prior-art recall on a narrow technical problem. Whichever you export BibTeX from, run CiteGuard or CiteCheck for BibTeX before submission. CiteCheck retraction and arXiv-to-published checks are Pro features.",
    faqs: [
      {
        question: "Why does Undermind take several minutes while Consensus answers in seconds?",
        answer:
          "Consensus runs a single-pass semantic retrieval and synthesis over indexed papers, making it near-instant. Undermind operates like a human researcher: it launches initial queries, reads top abstracts, extracts domain terminology and key citations, and runs multiple follow-up rounds until new relevant papers stop appearing.",
      },
      {
        question: "Can I export BibTeX from Consensus and Undermind directly into Overleaf?",
        answer:
          "Yes, both provide DOI-backed references that can be exported to BibTeX or imported into Zotero. Before submitting to IEEE, ACM, or a journal, audit the resulting `.bib` file with CiteGuard or CiteCheck for BibTeX. CiteCheck Pro can flag retractions and arXiv preprints that have a published version.",
      },
      {
        question: "Which tool is better for biomedical systematic reviews?",
        answer:
          "Consensus is faster for initial scoping and filtering by RCT or meta-analysis design, while Undermind excels at catching hard-to-find edge studies. For full PRISMA tabular extraction across uploaded PDFs, pair either one with Elicit.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "firecrawl-vs-tavily",
    title: "Firecrawl vs Tavily: Web Extraction API vs Agent Search API",
    metaDescription:
      "Technical comparison of Firecrawl and Tavily for AI agents and RAG: full-page Markdown/JSON extraction vs ranked web search API, chaining both, and cost per 1,000 requests.",
    pillar: "developer",
    toolASlug: "firecrawl",
    toolBSlug: "tavily",
    summary:
      "Firecrawl is a web crawling and extraction engine that turns target URLs and full documentation trees into clean Markdown or structured JSON, while Tavily is an LLM-optimized web search API that discovers ranked URLs and grounded snippets from open-ended queries.",
    specRows: [
      {
        dimension: "Primary Job",
        toolAValue: "Full-page scraping, recursive site crawling (`/crawl`, `/map`), and schema-driven JSON extraction (`/extract`)",
        toolBValue: "Real-time AI web search (`/search`) returning ranked URLs, relevance scores, and concise RAG snippets",
      },
      {
        dimension: "Free Tier",
        toolAValue: "1,000 free credits per month (about 1,000 pages scraped). Source: https://www.firecrawl.dev/pricing",
        toolBValue: "1,000 free API credits every month (no credit card required)",
      },
      {
        dimension: "Cost per 1,000 Requests",
        toolAValue: "Hobby: 15,000 credits/month; Standard: 100,000 credits/month. A basic scrape is 1 credit per page. Source: https://www.firecrawl.dev/pricing",
        toolBValue: "~$8 per 1,000 basic search credits on pay-as-you-go (2 credits per advanced search)",
      },
      {
        dimension: "JS Rendering & Anti-Bot",
        toolAValue: "Built-in headless browser rendering, proxy rotation, PDF parsing, and interactive page actions",
        toolBValue: "Search index + optional `/extract` endpoint; not built for deep interactive browser actions or site-wide crawls",
      },
      {
        dimension: "MCP & Agent SDKs",
        toolAValue: "Official Firecrawl MCP server, LangChain/LlamaIndex loaders, Python & Node SDKs",
        toolBValue: "Official Tavily MCP server, native LangGraph/CrewAI/Vercel AI SDK integrations",
      },
      {
        dimension: "Self-Hosting",
        toolAValue: "AGPL-3.0 open-source core available for self-hosting (managed cloud adds stealth proxies & scaling)",
        toolBValue: "Managed cloud API only",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Ingesting entire docs sites, extracting structured JSON tables, and scraping JS-heavy target URLs",
        toolBValue: "Giving AI agents live web discovery when the agent does not know the destination URLs ahead of time",
      },
    ],
    chooseAIf: [
      "You already know the domains or URLs you need to ingest (e.g., vendor docs, pricing pages, arXiv HTML, regulatory portals) and need complete, clean Markdown.",
      "You need recursive site crawling (`/crawl`), sitemap discovery (`/map`), or strict JSON schema extraction across JavaScript-rendered pages.",
      "You want the option to self-host an open-source crawler core later if volume scales.",
    ],
    chooseBIf: [
      "Your AI agent starts with an open-ended question and must discover live, authoritative web sources in a single low-latency API call.",
      "You want a generous 1,000-credit monthly recurring free tier for ongoing RAG and research agent development.",
      "Concise, pre-ranked snippets with source URLs are enough to answer the user without scraping entire 50-page sites.",
    ],
    verdict:
      "Firecrawl and Tavily solve adjacent halves of the agent web pipeline: Tavily finds the right pages, and Firecrawl extracts them completely. In production research agents, the highest-ROI pattern is chaining Tavily `/search` for discovery into Firecrawl `/scrape` or `/extract` only on the top 2–3 high-value URLs.",
    faqs: [
      {
        question: "Should I chain Tavily and Firecrawl together in one AI agent?",
        answer:
          "Yes. Use Tavily to run a fast web search and select the 2–3 most authoritative URLs, then call Firecrawl only when a snippet is truncated or you need full-page Markdown, tables, or structured JSON from a JS-heavy page. This keeps both token usage and scraping spend low.",
      },
      {
        question: "Can Tavily replace Firecrawl for scraping a full documentation site?",
        answer:
          "No. While Tavily includes a lightweight URL extract endpoint, it is not a recursive site crawler. Firecrawl's `/map` and `/crawl` endpoints are purpose-built for ingesting multi-page documentation trees into vector databases.",
      },
      {
        question: "Which has the better free tier for solo developers?",
        answer:
          "Tavily's 1,000 recurring monthly free credits make it easier to run an ongoing personal agent at zero cost, whereas Firecrawl's official pricing lists 1,000 free credits per month (https://www.firecrawl.dev/pricing). Firecrawl's core can also be self-hosted.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "context7-vs-github-mcp",
    title: "Context7 vs GitHub MCP Server: Live Library Docs vs Repo Operations",
    metaDescription:
      "Comparison of Context7 and GitHub MCP Server for Claude Code, Cursor, and Windsurf: version-exact docs vs PR/issue ops, context-token overhead, and pairing both.",
    pillar: "developer",
    toolASlug: "context7",
    toolBSlug: "github-mcp-server",
    summary:
      "Context7 injects version-accurate library documentation directly into your coding agent to stop hallucinated APIs, while GitHub MCP Server connects your agent to live repositories, issues, pull requests, and CI logs. Most developers pair both—while keeping GitHub MCP toolsets scoped to control token overhead.",
    specRows: [
      {
        dimension: "Core Capability",
        toolAValue: "Fetches up-to-date, version-pinned documentation & code snippets for open-source libraries",
        toolBValue: "Reads and mutates GitHub issues, pull requests, review threads, branches, code search, and Actions logs",
      },
      {
        dimension: "Tool Count & Token Overhead",
        toolAValue: "Ultra-lightweight (2 tools: resolve-library-id + get-library-docs; ~400–700 schema tokens)",
        toolBValue: "Large full surface (30–50+ tools if unfiltered; ~4,000–8,000+ tokens unless toolsets are scoped)",
      },
      {
        dimension: "Auth & Security Blast Radius",
        toolAValue: "Read-only public docs (optional API key for higher rate limits); near-zero write risk",
        toolBValue: "Requires GitHub PAT or OAuth app; write scopes can push commits, comment on PRs, or modify issues",
      },
      {
        dimension: "Pricing",
        toolAValue: "Free for individual developers (Upstash-hosted remote MCP or local npx); paid plans for high-volume teams",
        toolBValue: "Free open-source server from GitHub (MIT); uses your existing GitHub API rate limits",
      },
      {
        dimension: "Transport Support",
        toolAValue: "Remote Streamable HTTP / SSE and local stdio via npx",
        toolBValue: "Official remote hosted MCP endpoint (OAuth) or local Docker / Go binary stdio",
      },
      {
        dimension: "Best IDE / Agent Fit",
        toolAValue: "Cursor, Claude Code, Windsurf, Cline, and Codex CLI when writing code against fast-moving SDKs",
        toolBValue: "Claude Code, Cursor, and CI triage agents managing PR reviews, issue backlogs, and failing builds",
      },
    ],
    chooseAIf: [
      "Your coding agent keeps writing deprecated Next.js, Tailwind v4, Pydantic v2, or Supabase methods from outdated model training cutoffs.",
      "You want an always-on, read-only MCP server with negligible context-window overhead (~500 tokens).",
      "You primarily work locally and already handle git/GitHub via the `gh` CLI.",
    ],
    chooseBIf: [
      "You want your agent to read PR review comments, inspect cross-repo code, triage issues, or diagnose failing GitHub Actions runs directly.",
      "You run remote or desktop MCP clients (like Claude Desktop or IDE chat) without local `gh` CLI access.",
      "Your team wants audited GitHub App / OAuth permissions rather than ad-hoc shell scripts.",
    ],
    verdict:
      "Context7 and GitHub MCP Server are complementary rather than rivals: keep Context7 enabled globally because its 2-tool schema costs almost nothing and prevents API hallucinations, and enable GitHub MCP Server with scoped `--toolsets` (e.g., `repos,issues,pull_requests`) so it does not bloat your agent's context window.",
    faqs: [
      {
        question: "How do I stop GitHub MCP Server from burning thousands of context tokens?",
        answer:
          "Pass scoped toolsets (such as `repos,issues,pull_requests` instead of all toolsets) or enable read-only mode in your `.mcp.json` configuration. Trimming unused GitHub tools like Actions, Security Advisories, or Gists can cut schema overhead by more than half.",
      },
      {
        question: "Should I use GitHub MCP Server if I already have the `gh` CLI in Claude Code?",
        answer:
          "In terminal agents like Claude Code, `gh` CLI covers many PR and issue commands with zero persistent schema token cost. GitHub MCP Server shines in IDE/GUI clients (Cursor, Windsurf, Claude Desktop) or when you want structured, scoped OAuth tool access without giving shell execution.",
      },
      {
        question: "Does Context7 work for private internal company libraries?",
        answer:
          "Context7 is strongest for public open-source libraries indexed in its catalog. For private internal SDKs, point your coding agent directly at local source files or host an internal docs MCP server.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "composio-vs-fastmcp",
    title: "Composio vs FastMCP: Managed SaaS Connectors vs Custom Python MCP Servers",
    metaDescription:
      "Developer comparison of Composio and FastMCP: managed multi-tenant OAuth & 100+ SaaS MCP connectors vs self-hosted Python/FastAPI custom MCP server SDK.",
    pillar: "developer",
    toolASlug: "composio",
    toolBSlug: "fastmcp",
    summary:
      "Composio is a managed integration layer providing multi-tenant OAuth and 100+ pre-built SaaS MCP connectors (Gmail, Slack, Linear, GitHub, Notion), while FastMCP is an open-source Apache-2.0 Python framework for building and self-hosting your own custom MCP servers over internal APIs, databases, and scientific code.",
    specRows: [
      {
        dimension: "Primary Architecture",
        toolAValue: "Managed cloud integration & auth broker exposing 100+ third-party SaaS apps as agent tools / MCP endpoints",
        toolBValue: "Open-source Python SDK (`@mcp.tool`) for writing, testing, and deploying bespoke MCP servers",
      },
      {
        dimension: "OAuth & Multi-Tenant Auth",
        toolAValue: "Turnkey managed OAuth token storage, refresh, and per-end-user connection links out of the box",
        toolBValue: "Includes OAuth/JWT middleware helpers, but you configure and operate your own identity provider and token store",
      },
      {
        dimension: "License & Deployment",
        toolAValue: "Freemium SaaS cloud (Enterprise self-hosted/VPC options on custom plans)",
        toolBValue: "Apache-2.0 open source; runs anywhere (local stdio, Docker, Railway, Fly.io, or FastMCP Cloud)",
      },
      {
        dimension: "Pricing",
        toolAValue: "Free developer tier (monthly tool-call quota); paid plans scale by active tool calls and connected users",
        toolBValue: "100% free Python library; you only pay for your own server compute if hosted remotely",
      },
      {
        dimension: "Custom Domain / Lab Logic",
        toolAValue: "Possible via custom tool definitions, but optimized for standard third-party SaaS APIs",
        toolBValue: "Best-in-class for wrapping internal FastAPI apps, OpenAPI specs, SQL databases, or Python scientific libraries",
      },
      {
        dimension: "Testing & Developer Experience",
        toolAValue: "Web dashboard for testing OAuth connections and tool triggers across LangGraph, CrewAI, and MCP clients",
        toolBValue: "In-memory pytest client, Pydantic type validation, OpenAPI-to-MCP auto-generation, and server composition",
      },
    ],
    chooseAIf: [
      "You are shipping a customer-facing AI agent that needs end users to connect their own Gmail, Slack, Calendar, HubSpot, Linear, or Notion accounts safely.",
      "You do not want to build and maintain OAuth callback flows, token refresh jobs, and third-party API rate-limit wrappers for dozens of SaaS apps.",
      "You want instant MCP or framework-native (LangGraph, CrewAI, OpenAI Agents) tool bindings from a single managed dashboard.",
    ],
    chooseBIf: [
      "You are exposing internal company APIs, Postgres/SQLite databases, or Python scientific/ML pipelines (NumPy, SymPy, PyTorch, LaTeX) as MCP tools.",
      "You need strict local or VPC data residency with zero third-party middleware sitting between your agent and your data.",
      "You want full version-controlled Python code, pytest unit tests, and zero per-tool-call SaaS fees under Apache-2.0.",
    ],
    verdict:
      "Use Composio when the hard problem is multi-tenant OAuth across dozens of external SaaS apps; use FastMCP when the hard problem is exposing your own proprietary Python logic, internal APIs, or private lab data cleanly over MCP. Many production agent stacks use both side by side.",
    faqs: [
      {
        question: "Can FastMCP convert an existing FastAPI or OpenAPI service into an MCP server?",
        answer:
          "Yes. FastMCP includes built-in helpers (`FastMCP.from_fastapi()` and `FastMCP.from_openapi()`) that automatically expose typed endpoints as MCP tools, though you should still curate and trim routes so agents are not overwhelmed by dozens of raw REST endpoints.",
      },
      {
        question: "Does Composio lock me into a specific agent framework?",
        answer:
          "No. Composio exposes its managed connectors over standard MCP as well as native adapters for LangGraph, CrewAI, Vercel AI SDK, and OpenAI/Anthropic tool calling.",
      },
      {
        question: "Which should I pick for an internal academic lab or startup codebase?",
        answer:
          "Start with FastMCP for internal databases, compute scripts, and local tools (free, private, Apache-2.0). Add Composio only when you need managed multi-user OAuth into external SaaS platforms like Google Workspace, Slack, or Linear.",
      },
    ],
    lastVerified: "2026-12-26",
  },
];
