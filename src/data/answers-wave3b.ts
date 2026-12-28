import type { AnswerPage } from "@/types/directory";

export const ANSWERS_WAVE3B: AnswerPage[] = [
  {
    slug: "best-ai-coding-agents-for-scientific-python-and-latex-2026",
    question:
      "What Are the Best AI Coding Agents for Scientific Python and LaTeX Repositories in 2026?",
    metaDescription:
      "2026 stack of AI coding agents for .ipynb, matplotlib, NumPy, and .tex repositories: Claude Code, Cursor, Codex CLI, Aider, LaTeX Preflight, and CiteCheck for BibTeX.",
    pillar: "stem",
    topicTag: "Scientific Coding & LaTeX",
    directAnswer:
      "For hybrid scientific Python and LaTeX repositories (`.ipynb`, matplotlib figure scripts, and `.tex` manuscripts), Claude Code and Cursor lead on multi-file refactors and figure-to-paper synchronization. Use Codex CLI or Aider when you need lightweight terminal diffs or local open-weight privacy, and pair your editor with Open VSX extensions LaTeX Preflight and CiteCheck for BibTeX before submission.",
    recommendations: [
      {
        toolSlug: "claude-code",
        role: "Best Terminal Agent for Multi-File Python + LaTeX Sync",
        whyItFits:
          "Reads Jupyter scripts, regenerates matplotlib/PGF figures, compiles `pdflatex`/`latexmk`, and fixes broken table alignments or cross-references in a single terminal loop.",
        watchOut:
          "Usage scales with context length on large `.ipynb` files with embedded base64 images—strip notebook outputs before running long sessions.",
      },
      {
        toolSlug: "cursor",
        role: "Best Visual IDE for Interactive Notebook & TeX Editing",
        whyItFits:
          "Combines inline diff previews, LaTeX Workshop PDF side-by-side sync, and multi-model Agent mode for researchers who prefer a full GUI editor.",
        watchOut:
          "Enable Privacy Mode on unpublished manuscripts or sensitive lab datasets so prompts are not retained for training.",
      },
      {
        toolSlug: "codex-cli",
        role: "Best Sandboxed CLI Agent for Reproducible Experiment Scripts",
        whyItFits:
          "Runs tightly scoped terminal edits, pytest checks, and Python benchmark scripts with explicit approval modes and clean Git diffs.",
        watchOut:
          "Less visual than an IDE when inspecting compiled PDF layouts or interactive Jupyter plots.",
      },
      {
        toolSlug: "aider",
        role: "Best Open-Source Agent for Local Privacy & Git-First Workflows",
        whyItFits:
          "Connects directly to local Ollama/vLLM endpoints or BYOK APIs and creates atomic Git commits for every scientific script or `.tex` edit.",
        watchOut:
          "Requires manual model selection and local GPU hardware if running completely offline.",
      },
      {
        toolSlug: "latex-preflight",
        role: "Pre-Submission Double-Blind & Metadata Auditor (Open VSX / VS Code)",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. Free checks cover the current `.tex` file for broken references, missing figures, and TODO/FIXME markers. Pro adds multi-file scanning and double-blind source checks.",
        watchOut:
          "Not a compiler or prose rewriter; run it alongside LaTeX Workshop as your final submission gate.",
      },
      {
        toolSlug: "citecheck-bibtex",
        role: "Deterministic `.bib` Hallucination & DOI Verifier (Open VSX / VS Code)",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. Free checks cover offline `.bib` hygiene and Crossref verification for the first 30 entries of the current file. Pro adds OpenAlex, retractions, and arXiv-to-published detection.",
        watchOut:
          "Needs live internet access to query bibliographic APIs during the verification pass.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Keep raw `.ipynb` outputs out of agent context",
        detail:
          "Use Jupytext or strip base64 plot blobs from notebooks so coding agents spend context tokens on Python logic and `.tex` equations instead of megabytes of encoded PNGs.",
      },
      {
        step: "2. Automate figure regeneration and LaTeX compilation",
        detail:
          "Let Claude Code or Codex CLI run `python generate_figs.py && latexmk -pdf main.tex` so numerical tables and plots stay strictly synchronized with the manuscript.",
      },
      {
        step: "3. Enforce local privacy and deterministic pre-submission checks",
        detail:
          "For embargoed or clinical datasets, run Aider with local models; before every upload, run LaTeX Preflight and CiteCheck for BibTeX from Open VSX.",
      },
    ],
    faqs: [
      {
        question: "Can AI coding agents safely edit Jupyter notebooks (`.ipynb`)?",
        answer:
          "Yes, though raw `.ipynb` JSON with embedded image outputs bloats token usage and invites merge conflicts. Converting analysis scripts to `.py` (or Jupytext paired files) makes Claude Code, Cursor, and Aider dramatically faster and cleaner.",
      },
      {
        question: "How do I stop a coding agent from hallucinating BibTeX citations in `.tex` files?",
        answer:
          "Never ask a coding agent to invent `.bib` entries from memory. Pull entries from Zotero or OpenAlex, and run CiteCheck for BibTeX in VS Code or Open VSX to check DOIs and titles. Free online checks cover the first 30 entries of the current file.",
      },
      {
        question: "Which setup works best for air-gapped or HIPAA-sensitive lab repositories?",
        answer:
          "Pair Aider or Continue with a local Ollama/vLLM server running open-weight coding models, and keep LaTeX compilation and LaTeX Preflight checks 100% local.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "best-ai-tools-for-reading-and-summarizing-stem-pdfs-2026",
    question:
      "What Are the Best AI Tools for Reading and Summarizing STEM PDFs in 2026?",
    metaDescription:
      "Verified 2026 guide to reading multi-column STEM PDFs with equations and tables without hallucinated claims: NotebookLM, SciSpace, Elicit, MinerU, Mathpix, and SciSummary.",
    pillar: "stem",
    topicTag: "PDF Reading & Synthesis",
    directAnswer:
      "For grounded Q&A across uploaded STEM PDFs, NotebookLM and SciSpace lead because every claim links back to an exact source passage. Use Elicit when you need structured extraction tables across dozens of PDFs, MinerU or Mathpix when multi-column equations and dense tables must be parsed into clean LaTeX/Markdown first, and SciSummary for quick email-based paper digests.",
    recommendations: [
      {
        toolSlug: "notebooklm",
        role: "Best Free Grounded Multi-PDF Research Workspace",
        whyItFits:
          "Restricts answers strictly to your uploaded PDFs with inline clickable passage citations and supports synthesizing 50+ papers in one notebook.",
        watchOut:
          "Complex multi-line LaTeX equations and dense small-font tables can occasionally lose formatting during PDF ingestion.",
      },
      {
        toolSlug: "scispace",
        role: "Best Side-by-Side Paper Reader for Equations & Technical Jargon",
        whyItFits:
          "Lets you highlight any equation, figure, or dense methods paragraph inside a two-column STEM PDF and get an inline explanation without leaving the page.",
        watchOut:
          "Free tier caps daily Copilot queries and high-quality model passes.",
      },
      {
        toolSlug: "elicit",
        role: "Best for Structured Extraction Tables Across 20–500 PDFs",
        whyItFits:
          "Extracts custom columns (dataset, sample size, baseline metrics, limitations) across uploaded PDFs with verbatim supporting quotes per cell.",
        watchOut:
          "Monthly credit consumption scales quickly on full-text extraction across large systematic review batches.",
      },
      {
        toolSlug: "mineru",
        role: "Best Open-Source Parser for Multi-Column STEM PDFs & Equations",
        whyItFits:
          "Accurately preserves two-column reading order, converts formulas to LaTeX, and outputs clean Markdown/HTML tables locally before you feed them to any LLM.",
        watchOut:
          "Requires a local GPU or hosted API setup rather than a simple consumer web reader.",
      },
      {
        toolSlug: "mathpix",
        role: "Best High-Precision Math OCR for Dense Formulas & Tables",
        whyItFits:
          "Industry-standard accuracy on handwritten derivations, IEEE/arXiv two-column equations, and complex chemical or tabular layouts.",
        watchOut:
          "Free tier page limits are tight; heavy batch PDF conversion requires a paid plan or API credits.",
      },
      {
        toolSlug: "scisummary",
        role: "Fastest Lightweight Digest Tool for Triage Reading",
        whyItFits:
          "Generates quick structured summaries of long papers via web upload or email forwarding so you can decide which PDFs deserve a deep read.",
        watchOut:
          "Better for rapid triage than verifying exact quantitative claims or equations.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Check layout complexity before trusting raw PDF chat",
        detail:
          "If a PDF has two-column IEEE formatting, inline matrix equations, or merged tables, parse it through MinerU or Mathpix first so the LLM does not scramble column reading order.",
      },
      {
        step: "2. Demand clickable passage provenance",
        detail:
          "Prefer NotebookLM, SciSpace, or Elicit—which highlight exact source spans—so you can audit every numerical result and p-value against the original paper.",
      },
      {
        step: "3. Separate triage summaries from citable manuscript claims",
        detail:
          "Use SciSummary or NotebookLM Audio Overviews for fast screening, but always verify quotes and equations in the source PDF before citing them in a paper.",
      },
    ],
    faqs: [
      {
        question: "Why do general chatbots misread two-column STEM PDFs?",
        answer:
          "Basic PDF text extractors often read across column boundaries line by line, corrupting equations, footnotes, and table headers. Dedicated layout-aware parsers like MinerU and Mathpix reconstruct column order and LaTeX math before summarization.",
      },
      {
        question: "Which STEM PDF reader has the lowest risk of hallucinating claims?",
        answer:
          "NotebookLM and Elicit are among the safest because both constrain answers to your uploaded documents and attach clickable verbatim quotes to every statement or table cell.",
      },
      {
        question: "Is it safe to upload unpublished peer-review PDFs to cloud AI readers?",
        answer:
          "Most journals and conferences strictly prohibit uploading confidential peer-review manuscripts to third-party cloud AI services. For confidential PDFs, run MinerU locally with a local LLM instead of cloud readers.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-ai-grant-writing-and-academic-editing-tools-2026",
    question:
      "What Are the Best AI Grant Writing and Academic Editing Tools in 2026?",
    metaDescription:
      "2026 guide to LaTeX-safe academic editing and grant polishing tools: Paperpal, Writefull, Trinka, Wordvice AI, LanguageTool, and LaTeX Preflight.",
    pillar: "stem",
    topicTag: "Academic Editing & Grants",
    directAnswer:
      "For NIH/NSF grants and peer-reviewed manuscripts, Paperpal and Writefull lead because they polish academic prose while preserving technical terminology and LaTeX syntax. Use Trinka or Wordvice AI for discipline-specific style checks, self-hosted LanguageTool for zero-training local privacy, and LaTeX Preflight plus DraftLedger (https://draftledger.store) to audit submission readiness and AI-usage disclosure records.",
    recommendations: [
      {
        toolSlug: "paperpal",
        role: "Best All-Around Academic Copy-Editor & Submission Readiness Checker",
        whyItFits:
          "Trained on published scholarly manuscripts with native Microsoft Word and Overleaf plugins, offering concise academic rewrites and journal submission checks.",
        watchOut:
          "Free tier caps daily suggestions; full unlimited polishing requires a Prime subscription.",
      },
      {
        toolSlug: "writefull",
        role: "Best LaTeX-Native Academic Editor Inside Overleaf",
        whyItFits:
          "Parses `.tex` files natively so math environments, macros, and `\\cite{}` keys are never corrupted during grammar and clarity edits.",
        watchOut:
          "Focused on sentence-level language quality rather than grant budget narratives or structural peer review.",
      },
      {
        toolSlug: "trinka",
        role: "Best Grammar & Consistency Checker for Technical & Biomedical Prose",
        whyItFits:
          "Handles domain-specific STEM terminology, unit conventions, and journal style guides (AMA, APA, IEEE) with dedicated publication-readiness checks.",
        watchOut:
          "Sensitive grant drafts require checking enterprise/sensitive-data plan terms before uploading.",
      },
      {
        toolSlug: "wordvice-ai",
        role: "Best Multi-Mode Academic Proofreader with Human-Editing Upgrade Path",
        whyItFits:
          "Offers light-to-heavy academic editing modes for abstracts, cover letters, and grant aims, with an option to escalate critical submissions to human PhD editors.",
        watchOut:
          "Aggressive 'heavy' rewrite modes can alter subtle scientific caveats—always diff every sentence.",
      },
      {
        toolSlug: "languagetool",
        role: "Best Zero-Training Local Privacy Editor for Confidential Grants",
        whyItFits:
          "Can be self-hosted locally via Docker and wired into VS Code (`LTeX+`) or LibreOffice so embargoed NIH/NSF proposals never leave your lab machine.",
        watchOut:
          "Rule-based and lightweight neural checks are less fluent at restructuring awkward paragraphs than Paperpal or Writefull.",
      },
      {
        toolSlug: "latex-preflight",
        role: "Local Pre-Submission & Anonymity Gate for LaTeX Grants and Papers",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. Free checks cover current-file cross-references, missing figures, and TODO/FIXME markers. Pro adds double-blind source checks, including `pdfauthor` fields.",
        watchOut:
          "Complements prose editors rather than checking English grammar.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Check funder and publisher AI disclosure policies first",
        detail:
          "NIH, NSF, Elsevier, Springer Nature, and IEEE allow copy-editing for grammar and clarity when properly disclosed, but prohibit delegating scientific novelty or peer review. Track exact editing provenance with tools like DraftLedger (https://draftledger.store) when submitting to strict journals.",
      },
      {
        step: "2. Protect unpublished data and LaTeX syntax",
        detail:
          "Never paste proprietary grant aims into consumer chatbots that train on user inputs. Use zero-training enterprise/academic tiers or self-hosted LanguageTool, and keep LaTeX edits inside Writefull or Paperpal.",
      },
      {
        step: "3. Keep edits surgical, never wholesale rewrites",
        detail:
          "Review edits line by line so hedging words ('suggests', 'correlates with', 'under assumption X') are never inflated into overconfident claims that reviewers will reject.",
      },
    ],
    faqs: [
      {
        question: "Are AI editing tools allowed for NIH, NSF, and ERC grant proposals?",
        answer:
          "Funders generally permit grammar and clarity copy-editing tools, provided the investigators remain fully responsible for scientific content, originality, and accuracy, and confidential reviewer materials are never uploaded to AI tools. Always check the current solicitation's AI disclosure rules and log your tool usage cleanly (for example with https://draftledger.store).",
      },
      {
        question: "Which academic editor is safest for LaTeX manuscripts?",
        answer:
          "Writefull and Paperpal both offer Overleaf integrations designed to skip LaTeX commands and math environments. For offline local `.tex` repos, pair self-hosted LanguageTool (`LTeX+`) with LaTeX Preflight.",
      },
      {
        question: "How do I avoid triggering false-positive AI detection when editing as a non-native English author?",
        answer:
          "Stick to targeted grammar, preposition, and conciseness fixes rather than full-paragraph 'rewrite' buttons, which flatten sentence variety and can trigger noisy AI detectors.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "best-mcp-servers-for-web-scraping-and-browser-automation-2026",
    question:
      "What Are the Best MCP Servers for Web Scraping and Browser Automation in 2026?",
    metaDescription:
      "2026 developer guide to MCP servers for web scraping and browser automation: Firecrawl, Apify, Playwright MCP, Browserbase, and Crawl4AI compared on JS rendering, anti-bot, and cost.",
    pillar: "developer",
    topicTag: "MCP Scraping & Browsers",
    directAnswer:
      "For turning documentation and JS-rendered pages into clean Markdown over MCP, Firecrawl is the fastest drop-in choice. Use Apify MCP Server for thousands of pre-built anti-bot scrapers and pay-per-event Actors, Playwright MCP for local accessibility-tree browser automation, Browserbase for cloud stealth sessions, and Crawl4AI when you want zero-fee self-hosted Python crawling.",
    recommendations: [
      {
        toolSlug: "firecrawl",
        role: "Best Hosted MCP Server for Clean Markdown & Structured Extraction",
        whyItFits:
          "Exposes `/scrape`, `/crawl`, `/map`, and `/extract` directly over MCP so coding and research agents ingest JS-rendered pages without writing selectors.",
        watchOut:
          "Costs roughly $5–$16 per 1,000 standard pages on cloud plans; heavy recursive crawls need explicit depth limits.",
      },
      {
        toolSlug: "apify",
        role: "Best MCP Server for Anti-Bot Sites & Pre-Built Marketplace Actors",
        whyItFits:
          "Apify's remote Streamable HTTP MCP server lets agents dynamically invoke thousands of specialized Actors with managed residential proxies and pay-per-event pricing.",
        watchOut:
          "Set max-item and compute budgets per Actor call so an autonomous agent loop cannot drain credits unexpectedly.",
      },
      {
        toolSlug: "playwright-mcp",
        role: "Best Free Local MCP Server for Interactive DOM & QA Automation",
        whyItFits:
          "Official Microsoft stdio MCP server driving real Chromium/Firefox via structured accessibility snapshots—ideal for local UI debugging, form filling, and authenticated intranet pages.",
        watchOut:
          "Runs headless/headed browsers on your local RAM and lacks managed residential proxy rotation for hostile public anti-bot sites.",
      },
      {
        toolSlug: "browserbase",
        role: "Best Cloud Stealth Browser Infrastructure for Authenticated Agents",
        whyItFits:
          "Provides persistent remote browser sessions, built-in CAPTCHA solving, stealth fingerprinting, and session replay debugging over MCP.",
        watchOut:
          "Billed by browser session minutes and proxy bandwidth, making it pricier than static Markdown fetchers when simple scraping suffices.",
      },
      {
        toolSlug: "crawl4ai",
        role: "Best Open-Source Self-Hosted Crawler for Zero Per-Page Fees",
        whyItFits:
          "Apache-2.0 Python async Playwright engine with BM25 content pruning and Docker/MCP wrappers—ideal for high-volume local RAG ingestion.",
        watchOut:
          "You own browser memory management and external proxy configuration on WAF-protected targets.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Choose remote Streamable HTTP vs local stdio transport",
        detail:
          "Use local stdio (`playwright-mcp`, local `crawl4ai`) when accessing `localhost`, VPNs, or local cookies; use remote Streamable HTTP (`firecrawl`, `apify`, `browserbase`) for cloud scalability and managed proxy rotation.",
      },
      {
        step: "2. Match tool weight to target anti-bot difficulty",
        detail:
          "Do not spin up a stealth Browserbase session just to read static docs—start with Firecrawl or Crawl4AI Markdown extraction, and escalate to Apify Actors or Browserbase only when Cloudflare/WAF blocks standard fetches.",
      },
      {
        step: "3. Cap token payloads and page depth",
        detail:
          "Configure markdown-only mode, `onlyMainContent`, and strict page/item limits in your MCP server config so a single scraped page never blows out your agent's context window.",
      },
    ],
    faqs: [
      {
        question: "What does web scraping over MCP typically cost per 1,000 pages?",
        answer:
          "Self-hosted Crawl4AI and local Playwright MCP cost $0 in API fees (only your own compute/proxies). Hosted Firecrawl runs roughly $5–$16 per 1,000 standard pages depending on tier, while Apify pay-per-event Actors vary from ~$2–$15 per 1,000 records depending on residential proxy usage.",
      },
      {
        question: "When should I use Playwright MCP instead of Firecrawl MCP?",
        answer:
          "Use Playwright MCP when the agent must click buttons, submit multi-step forms, inspect console errors, or verify a local dev server (`localhost:3000`). Use Firecrawl when the goal is fast, token-efficient Markdown or JSON extraction from public URLs.",
      },
      {
        question: "How do I prevent an AI agent from getting blocked by Cloudflare during scraping?",
        answer:
          "Route requests through managed stealth infrastructure such as Apify Actors (with residential proxies) or Browserbase remote sessions rather than raw local headless Chromium.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-mcp-servers-for-financial-filings-and-procurement-data-2026",
    question:
      "What Are the Best MCP Servers for Financial Filings and Public Procurement Data in 2026?",
    metaDescription:
      "Structured MCP & agent access to SEC EDGAR Form D, EU TED tenders, UK Find a Tender/Contracts Finder, French BODACC, and academic papers via Apify MCP Server & n8n.",
    pillar: "developer",
    topicTag: "MCP Filings & Procurement",
    directAnswer:
      "For structured agent access to SEC EDGAR Form D funding filings, EU TED public tenders, UK Find a Tender/Contracts Finder, French BODACC corporate events, and unified academic literature, connect Apify MCP Server to specialized pay-per-event Actors (including five LabBench maker Actors by hakuitachi) and orchestrate scheduled alerts with n8n.",
    recommendations: [
      {
        toolSlug: "sec-form-d-funding-monitor",
        role: "SEC EDGAR Form D & Form D/A Private Funding MCP Actor (Maker Disclosure)",
        whyItFits:
          "LabBench ecosystem maker Actor (hakuitachi on Apify Store) that parses raw SEC EDGAR Form D and Form D/A XML into company-level funding rounds at $0.005–$0.008 per filing, callable via Apify MCP Server.",
        watchOut:
          "Covers US SEC-registered private placements only; Form D filings do not always list lead investors or valuations.",
      },
      {
        toolSlug: "eu-ted-tender-monitor",
        role: "EU TED Public Procurement & Deadline Change MCP Actor (Maker Disclosure)",
        whyItFits:
          "LabBench ecosystem maker Actor (hakuitachi on Apify Store) monitoring EU TED notices by keyword, CPV code, and buyer country while emitting structured diffs for deadline, value, corrigendum, and award changes.",
        watchOut:
          "Scoped to EU-threshold Tenders Electronic Daily (TED) notices rather than sub-threshold municipal portals.",
      },
      {
        toolSlug: "uk-tenders-monitor",
        role: "UK Find a Tender + Contracts Finder OCID-Deduplicated Actor (Maker Disclosure)",
        whyItFits:
          "LabBench ecosystem maker Actor (hakuitachi on Apify Store) unifying both UK public procurement portals with OCID deduplication and change detection on pay-per-event pricing.",
        watchOut:
          "Focused exclusively on UK public sector tenders and contract awards.",
      },
      {
        toolSlug: "france-company-events-monitor",
        role: "French BODACC Corporate & Insolvency Events Actor (Maker Disclosure)",
        whyItFits:
          "LabBench ecosystem maker Actor (hakuitachi on Apify Store) tracking French creations, modifications, insolvencies, liquidations, and annual accounts with optional SIREN profile enrichment.",
        watchOut:
          "Limited to French legal entities published in the official BODACC registry.",
      },
      {
        toolSlug: "academic-literature-mcp",
        role: "Unified OpenAlex, PubMed & arXiv Native MCP Server (Maker Disclosure)",
        whyItFits:
          "LabBench ecosystem maker MCP server (hakuitachi on Apify Store) combining R&D/grant literature diligence across OpenAlex, PubMed, and arXiv with DOI deduplication and citation counts.",
        watchOut:
          "Returns metadata, abstracts, and open-access links rather than parsing paywalled full-text PDFs.",
      },
      {
        toolSlug: "apify",
        role: "Hosted Remote MCP Server & Pay-Per-Event Execution Runtime",
        whyItFits:
          "Provides the managed Streamable HTTP MCP gateway (`mcp.apify.com`) and $5/mo free platform credit to invoke any Store Actor from Claude Code, Cursor, or Windsurf.",
        watchOut:
          "Requires an Apify API token and explicit item/event limits on autonomous agent runs.",
      },
      {
        toolSlug: "n8n",
        role: "Scheduled Alerting, Deduplication & CRM/Slack Routing Layer",
        whyItFits:
          "Triggers daily or hourly Actor runs via webhook/API, filters high-value filings or tenders with an LLM node, and pushes alerts to Slack, Notion, or HubSpot.",
        watchOut:
          "Self-hosted n8n requires maintaining your own Docker host and credential store.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Prefer structured registry parsers over generic web search",
        detail:
          "Generic web search misses XML filing fields like SEC accession numbers, CPV codes, OCIDs, and SIREN IDs. Purpose-built Actors return deterministic JSON schemas with official source links.",
      },
      {
        step: "2. Separate interactive MCP queries from scheduled change alerts",
        detail:
          "Connect Apify MCP Server to Claude Code or Cursor for ad-hoc diligence questions, and wire the same Actors into n8n or Make webhooks for daily deadline-change and new-filing alerts.",
      },
      {
        step: "3. Audit pay-per-event unit economics on narrow watchlists first",
        detail:
          "All five hakuitachi maker Actors run on Apify's $5/mo free tier credit; validate your CPV codes, keywords, and date windows on a small run before scaling to broad country-wide sweeps.",
      },
    ],
    faqs: [
      {
        question: "How do I connect these Apify Actors to Claude Code, Cursor, or Windsurf via MCP?",
        answer:
          "Add Apify's hosted MCP Server endpoint to your `.mcp.json` or IDE MCP settings with your Apify API token and specify the Actor IDs (such as `hakuitachi/sec-form-d-funding-monitor` or `hakuitachi/eu-ted-tender-change-monitor`) so only those targeted tools load into context.",
      },
      {
        question: "Are the five hakuitachi Actors independent third-party listings?",
        answer:
          "No—full disclosure: `sec-form-d-funding-monitor`, `eu-ted-tender-monitor`, `uk-tenders-monitor`, `france-company-events-monitor`, and `academic-literature-mcp` are LabBench ecosystem maker products published by hakuitachi on Apify Store. They are included here alongside Apify and n8n because they directly solve structured MCP access for these registries.",
      },
      {
        question: "Can I use these procurement and filing monitors without an AI coding agent?",
        answer:
          "Yes. Every Actor also exposes a standard REST API, scheduled Apify console runs, CSV/JSON dataset exports, and direct n8n and Make webhook integrations.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-mcp-servers-for-postgres-supabase-and-sqlite-databases-2026",
    question:
      "What Are the Best MCP Servers for Postgres, Supabase, and SQLite Databases in 2026?",
    metaDescription:
      "2026 security-first guide to database MCP servers for Postgres, Supabase, and SQLite: Supabase MCP, MCP Reference Servers, FastMCP, Desktop Commander, and Smithery.",
    pillar: "developer",
    topicTag: "MCP & Databases",
    directAnswer:
      "For hosted Postgres with Row-Level Security, use the official Supabase MCP server in read-only mode. For standard Postgres or local SQLite inspection, start with official MCP Reference Servers, and build a custom FastMCP server whenever you need strict parameterized queries, schema caching, or read-only transaction enforcement that prevents coding agents from running destructive SQL.",
    recommendations: [
      {
        toolSlug: "supabase",
        role: "Best Official Managed MCP Server for Postgres, RLS & Migrations",
        whyItFits:
          "Official Supabase MCP server supports scoped project access, read-only mode, schema inspection, branch management, and Edge Function logs right from Claude Code or Cursor.",
        watchOut:
          "Never connect a production Supabase service-role key with write permissions to an autonomous coding agent—use a development branch or read-only mode.",
      },
      {
        toolSlug: "mcp-reference-servers",
        role: "Best Minimal Baseline for Read-Only Postgres & SQLite Inspection",
        whyItFits:
          "Provides clean, auditable reference implementations for read-only database schema discovery and query execution without bloated third-party wrappers.",
        watchOut:
          "Community forks vary in maintenance; pin exact commit hashes or package versions when deploying in team configs.",
      },
      {
        toolSlug: "fastmcp",
        role: "Best Framework for Custom Guardrailed SQL & Domain MCP Servers",
        whyItFits:
          "Lets Python teams expose pre-approved parameterized queries (`@mcp.tool`) over Postgres or SQLite, enforce `BEGIN TRANSACTION READ ONLY`, and cache compact schema summaries.",
        watchOut:
          "Requires writing and maintaining ~50–100 lines of Python, though this is the safest pattern for production data.",
      },
      {
        toolSlug: "desktop-commander-mcp",
        role: "Best Local Fallback for Ad-Hoc `sqlite3` / `psql` CLI Inspection",
        whyItFits:
          "Allows desktop MCP clients without native shell tools to run local `sqlite3 -readonly` or `psql` inspection commands against dev databases.",
        watchOut:
          "Broad shell execution carries higher blast radius than a dedicated read-only SQL MCP server—require manual command approval.",
      },
      {
        toolSlug: "smithery",
        role: "Best Registry for Auditing & Discovering Database MCP Servers",
        whyItFits:
          "Helps teams compare Postgres, SQLite, MySQL, and DuckDB MCP server implementations, inspect tool schemas, and check repository activity before installing.",
        watchOut:
          "Always audit the upstream GitHub repo and verify read-only SQL enforcement rather than trusting directory popularity alone.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Enforce read-only permissions at the database role level",
        detail:
          "Never rely on prompt instructions like 'do not run DROP TABLE'. Create a dedicated Postgres role with `GRANT SELECT` only and `default_transaction_read_only = on`, or open SQLite with `mode=ro`.",
      },
      {
        step: "2. Respect Postgres Row-Level Security (RLS) and avoid service-role keys",
        detail:
          "When using Supabase MCP or custom FastMCP servers on multi-tenant tables, connect with scoped roles that honor RLS policies rather than bypassing them with superuser credentials.",
      },
      {
        step: "3. Cache schemas and cap row counts to protect context windows",
        detail:
          "Inject compact table/column summaries and enforce `LIMIT 50` on agent queries so a careless `SELECT *` on a million-row table does not crash your agent session.",
      },
    ],
    faqs: [
      {
        question: "How do I prevent a coding agent from running destructive SQL (`DROP`, `DELETE`, `UPDATE`) via MCP?",
        answer:
          "Enforce safety in the database itself, not the prompt: connect your MCP server using a dedicated read-only Postgres user (`GRANT SELECT` only, `SET default_transaction_read_only = on`) or SQLite URI `?mode=ro`, and run migrations only against ephemeral dev/staging branches.",
      },
      {
        question: "Should I expose raw `execute_sql` or custom FastMCP tools for production analytics?",
        answer:
          "For local dev debugging, a read-only `execute_sql` tool is convenient. For production or shared team analytics, building a small FastMCP server with typed, parameterized query tools prevents runaway full-table scans and accidental PII exposure.",
      },
      {
        question: "Why do large Postgres schemas slow down MCP coding agents?",
        answer:
          "Dumping hundreds of tables and column comments into every prompt burns thousands of tokens. Prefer MCP servers that list table names first and fetch detailed `DESCRIBE` schemas on demand (or cache only the active schema).",
      },
    ],
    lastVerified: "2026-12-26",
  },
];
