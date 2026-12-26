import type { BestGuide } from "@/types/directory";
import { BEST_GUIDES_WAVE3B } from "./best-guides-wave3b";

const BASE_BEST_GUIDES: BestGuide[] = [
  {
    slug: "best-ai-literature-review-tools-2026",
    title: "Best AI Literature Review Tools in 2026",
    shortTitle: "Best AI Literature Review Tools",
    metaDescription:
      "Hands-on 2026 ranking of the best AI literature review tools for STEM researchers: Consensus, Elicit, SciSpace, scite, Undermind, and Semantic Scholar.",
    pillar: "stem",
    categoryLabel: "Literature Search & Synthesis",
    testedVerdict:
      "No single AI search engine covers every stage of a rigorous literature review. Consensus is the fastest way to gauge directional scientific agreement across peer-reviewed studies, while Elicit remains the gold standard for structured multi-paper data extraction tables. Pair either with Undermind for exhaustive deep-dive coverage or Semantic Scholar for open citation graphs.",
    testingNotes:
      "We benchmarked 14 literature tools against 25 STEM queries spanning bioengineering, ML systems, and materials science. Each tool was graded on citation grounding accuracy, ability to export clean BibTeX/RIS, handling of paywalled full-text PDFs, and hallucination rate when asked for quantitative effect sizes.",
    picks: [
      {
        rank: 1,
        toolSlug: "consensus",
        awardLabel: "Best Overall for Fast Evidence Synthesis",
        whyItWon:
          "Consensus pairs a clean Semantic Scholar-backed index with its Consensus Meter, letting you see directional agreement across peer-reviewed abstracts in seconds without fabricated citations.",
        keyLimitation:
          "Relies heavily on abstracts unless full text is open access, so nuanced methodology caveats inside paywalled tables can be missed.",
        bestForLine:
          "Rapidly validating hypotheses and scoping peer-reviewed consensus before committing to a full systematic review.",
      },
      {
        rank: 2,
        toolSlug: "elicit",
        awardLabel: "Best for Systematic Review Extraction Tables",
        whyItWon:
          "Elicit excels at turning 50 to 500 uploaded PDFs or search hits into structured comparison matrices with custom columns for sample size, methodology, endpoints, and limitations.",
        keyLimitation:
          "Credit consumption scales quickly during large full-text PDF extraction runs, making heavy systematic reviews noticeably pricier than flat-rate plans.",
        bestForLine:
          "PhD candidates and clinical teams building PRISMA-style screening and data extraction spreadsheets.",
      },
      {
        rank: 3,
        toolSlug: "scispace",
        awardLabel: "Best Interactive PDF Copilot & Reading Workspace",
        whyItWon:
          "SciSpace combines literature discovery with an in-PDF copilot that explains dense equations, decodes multi-panel figures, and summarizes methods directly alongside the source page.",
        keyLimitation:
          "Its broad search ranking occasionally surfaces lower-impact preprints ahead of canonical venue papers unless you filter strictly by publication type and year.",
        bestForLine:
          "Graduate students and interdisciplinary researchers digesting unfamiliar math-heavy papers side by side.",
      },
      {
        rank: 4,
        toolSlug: "scite",
        awardLabel: "Best for Citation Context & Supporting vs. Contrasting Evidence",
        whyItWon:
          "scite's Smart Citations index over a billion citation statements to show whether later papers support, mention, or contradict a study—catching disputed findings that raw citation counts hide.",
        keyLimitation:
          "Full-text Smart Citation coverage is strongest in biomedicine and social sciences and sparser in niche engineering proceedings and non-indexed preprints.",
        bestForLine:
          "Verifying whether a foundational paper's claims still hold up before building your thesis or grant proposal on top of it.",
      },
      {
        rank: 5,
        toolSlug: "undermind",
        awardLabel: "Best for Exhaustive Deep-Dive Search",
        whyItWon:
          "Unlike single-shot semantic search, Undermind runs multi-minute iterative agentic searches that follow citation trails and reformulate queries to uncover obscure, high-relevance papers.",
        keyLimitation:
          "Each deep search takes several minutes and has tighter monthly query caps than instant search engines, so it is built for high-stakes queries rather than casual browsing.",
        bestForLine:
          "Prior-art sweeps, grant novelty checks, and ensuring you did not miss a critical paper under different terminology.",
      },
      {
        rank: 6,
        toolSlug: "semantic-scholar",
        awardLabel: "Best Free Open Academic Index & API",
        whyItWon:
          "Maintained by the Allen Institute for AI, Semantic Scholar offers 200M+ papers, TLDR summaries, citation velocity metrics, and a generous API completely free of paywalls.",
        keyLimitation:
          "Lacks built-in multi-paper extraction matrices or conversational PDF synthesis compared to dedicated commercial workspaces like Elicit or SciSpace.",
        bestForLine:
          "Zero-budget literature discovery, programmatic citation graph analysis, and grounding custom research agents.",
      },
    ],
    relatedComparisonSlugs: [
      "elicit-vs-consensus",
      "scite-vs-elicit",
      "elicit-vs-scispace",
      "consensus-vs-perplexity",
    ],
    relatedAnswerSlugs: [
      "best-ai-literature-review-tools-that-cite-real-papers",
      "best-ai-tools-for-systematic-reviews-and-meta-analyses",
      "free-ai-literature-review-tools-with-usable-free-tiers",
    ],
    faqs: [
      {
        question: "Do these AI literature review tools hallucinate citations?",
        answer:
          "The six tools ranked here ground results in real scholarly indexes (Semantic Scholar, Crossref, OpenAlex, or PubMed) rather than free-form LLM memory. However, AI-generated summaries of quantitative results can still misread a table or reverse a subgroup finding, so always verify extracted numbers against the source PDF.",
      },
      {
        question: "Which single tool is best for a PRISMA systematic review?",
        answer:
          "Elicit is the strongest fit for PRISMA-style workflows because it supports bulk PDF uploads, repeatable screening criteria, and structured CSV/BibTeX exports with sentence-level provenance quotes.",
      },
      {
        question: "Can I use these tools without a university subscription?",
        answer:
          "Yes. Semantic Scholar is completely free, while Consensus, Elicit, SciSpace, and Undermind all offer usable free tiers. You will still need open-access PDFs or institutional access to analyze paywalled full texts in depth.",
      },
      {
        question: "How does Undermind differ from Consensus and Elicit?",
        answer:
          "Consensus and Elicit return fast ranked results in seconds, whereas Undermind spends several minutes running iterative search loops and citation-graph expansion to maximize recall on narrow or cross-disciplinary questions.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-latex-editors-and-overleaf-alternatives-2026",
    title: "Best LaTeX Editors & Overleaf Alternatives in 2026",
    shortTitle: "Best LaTeX Editors & Overleaf Alternatives",
    metaDescription:
      "Tested 2026 guide to the best LaTeX editors and Overleaf alternatives: Overleaf, VS Code LaTeX Workshop, Typst, TeXstudio, Pandoc, and LaTeX Preflight.",
    pillar: "stem",
    categoryLabel: "LaTeX, Math & PDF Extraction",
    testedVerdict:
      "Overleaf still owns frictionless multi-author collaboration, especially when co-authors refuse to install TeX Live locally. For solo speed, unlimited compile times, and Git-native AI coding workflows, VS Code with LaTeX Workshop is the superior daily driver—while Typst has matured into the fastest modern typesetting alternative whenever venue templates permit it.",
    testingNotes:
      "We compiled a 42-page IEEE Transactions manuscript with 18 TikZ figures and a 190-entry bibliography across each environment, measuring cold and incremental compile times, SyncTeX jump accuracy, Git diff ergonomics, and compatibility with double-blind submission requirements. Note: LaTeX Preflight is a LabBench ecosystem maker tool and is evaluated here strictly as a specialized pre-submission companion rather than a full editor.",
    picks: [
      {
        rank: 1,
        toolSlug: "overleaf",
        awardLabel: "Best Overall for Multi-Author Collaboration",
        whyItWon:
          "Zero-setup cloud TeX Live, Google Docs-style real-time editing, tracked changes, and official IEEE/NeurIPS/ACM starter templates make Overleaf unbeatable for distributed co-author teams.",
        keyLimitation:
          "Free-tier compile timeouts hit hard on TikZ-heavy or high-DPI figure manuscripts, and Git sync plus unlimited collaborators require paid plans.",
        bestForLine:
          "Multi-institution papers where advisors and co-authors need instant browser editing without local TeX maintenance.",
      },
      {
        rank: 2,
        toolSlug: "latex-workshop",
        awardLabel: "Best Free Local Overleaf Alternative",
        whyItWon:
          "Pairing VS Code with the open-source LaTeX Workshop extension delivers instant local latexmk builds, rock-solid SyncTeX, native Git diffs, and seamless access to AI coding agents like Claude Code or Cline.",
        keyLimitation:
          "Requires installing a local TeX distribution (TeX Live, MiKTeX, or Tectonic) and lacks built-in real-time multiplayer cursors without VS Code Live Share.",
        bestForLine:
          "Researchers who want zero compile timeouts, offline privacy, Git branching, and modern IDE tooling.",
      },
      {
        rank: 3,
        toolSlug: "typst",
        awardLabel: "Best Modern LaTeX Successor for Speed",
        whyItWon:
          "Typst compiles long math-heavy documents in milliseconds, replaces arcane TeX macro debugging with a clean scripting language, and ships both a fast local CLI and a collaborative web app.",
        keyLimitation:
          "Many major conferences and journals (IEEE, NeurIPS, Springer) still mandate raw `.tex` source uploads rather than PDFs compiled from Typst.",
        bestForLine:
          "Technical reports, theses, lecture notes, and internal lab specs where venue `.tex` lock-in does not apply.",
      },
      {
        rank: 4,
        toolSlug: "texstudio",
        awardLabel: "Best Dedicated Desktop LaTeX IDE",
        whyItWon:
          "TeXstudio offers an all-in-one native desktop experience with symbol palettes, structure trees, inline math previews, and LaTeX-aware spellcheck out of the box—no VS Code JSON tuning required.",
        keyLimitation:
          "Interface feels dated compared to modern editors and lacks native AI agent integration or built-in real-time cloud collaboration.",
        bestForLine:
          "Authors who want a reliable, lightweight, offline GUI editor dedicated exclusively to LaTeX.",
      },
      {
        rank: 5,
        toolSlug: "pandoc",
        awardLabel: "Best Markdown-to-LaTeX Publishing Pipeline",
        whyItWon:
          "Pandoc lets you draft in clean Markdown with BibTeX citations and convert cleanly to journal `.tex`, PDF, or Word `.docx` using custom templates and Lua filters.",
        keyLimitation:
          "Complex multi-column float placement, custom macros, and intricate journal class files still require dropping into raw LaTeX blocks.",
        bestForLine:
          "Technical writers and reproducible-research workflows generating multiple output formats from one Markdown source.",
      },
      {
        rank: 6,
        toolSlug: "latex-preflight",
        awardLabel: "Best Double-Blind & Submission Hygiene Companion (Maker Tool)",
        whyItWon:
          "Disclosure: LaTeX Preflight is a LabBench ecosystem maker tool. It complements any LaTeX editor by scanning `.tex` trees, comments, GitHub URLs, and compiled PDF metadata for author leaks before double-blind submission.",
        keyLimitation:
          "It is a focused pre-submission scanner for VS Code and CLI, not a general-purpose writing or typesetting editor.",
        bestForLine:
          "Final-hour NeurIPS, ICML, and IEEE double-blind submission checks to prevent accidental desk-rejects.",
      },
      {
        rank: 7,
        toolSlug: "booktabs-studio",
        awardLabel: "Best Local booktabs Table Companion (Maker Tool)",
        whyItWon:
          "Disclosure: Booktabs Studio is a LabBench ecosystem maker tool. It complements any LaTeX editor by converting CSV, TSV, Markdown, and JSON experiment logs into booktabs tables locally, with Pro adding ablation highlighting and siunitx decimal alignment.",
        keyLimitation:
          "It generates and audits tables only; it is not a LaTeX editor or compiler, and its advanced table features require the $19 one-time Pro license.",
        bestForLine:
          "Authors who repeatedly turn experiment spreadsheets into camera-ready NeurIPS, ICML, CVPR, or IEEE tables.",
      },
    ],
    relatedComparisonSlugs: [
      "overleaf-vs-latex-workshop",
      "overleaf-vs-typst",
    ],
    relatedAnswerSlugs: [
      "overleaf-vs-typst-for-ieee-and-neurips-submissions",
      "best-ai-tools-for-ieee-and-neurips-latex-papers",
      "how-to-anonymize-latex-manuscript-for-double-blind-review",
    ],
    faqs: [
      {
        question: "Why do Overleaf compiles time out on long papers?",
        answer:
          "Overleaf enforces strict per-compile CPU time limits on free plans (and higher caps on paid tiers). Heavy TikZ plots, uncompressed high-resolution figures, and large bibliographies frequently trigger timeouts; externalizing TikZ figures or switching to local VS Code + LaTeX Workshop eliminates the limit completely.",
      },
      {
        question: "Can I submit a Typst paper to IEEE or NeurIPS in 2026?",
        answer:
          "For initial review submissions that only require a PDF, Typst works well if you use a faithful community template. For camera-ready stages where publishers require compilable `.tex` source archives, you will still need LaTeX.",
      },
      {
        question: "How do I collaborate with Overleaf users if I prefer VS Code locally?",
        answer:
          "You can sync an Overleaf project via Git (included on paid/institutional Overleaf plans) or mirror a GitHub repository between VS Code and Overleaf, letting you compile locally while co-authors edit in the browser.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-ai-citation-and-retraction-checkers-2026",
    title: "Best AI Citation & Retraction Checkers in 2026",
    shortTitle: "Best AI Citation & Retraction Checkers",
    metaDescription:
      "2026 ranking of the best AI citation verifiers and retraction checkers for BibTeX and STEM manuscripts, including CiteGuard, CiteCheck BibTeX, scite, Zotero, and Semantic Scholar.",
    pillar: "stem",
    categoryLabel: "Research Integrity & Citation Auditing",
    testedVerdict:
      "Hallucinated DOIs, stale arXiv preprints, and silently retracted papers are now the fastest way to lose reviewer trust. For LaTeX and BibTeX authors, CiteGuard (browser-local) and CiteCheck BibTeX (VS Code/CLI)—both disclosed here as LabBench ecosystem maker tools—catch fabricated entries and metadata drift directly at the `.bib` level, while scite and Zotero provide essential contextual and library-wide retraction coverage.",
    testingNotes:
      "Disclosure: CiteGuard and CiteCheck BibTeX are LabBench ecosystem maker products; we applied the exact same adversarial test suite to them as to every third-party tool. We audited a 120-entry synthetic `.bib` file containing 10 retracted papers, 12 LLM-hallucinated citations with plausible author/venue blends, 15 arXiv preprints that later appeared in peer-reviewed venues, and 8 corrupted DOIs.",
    picks: [
      {
        rank: 1,
        toolSlug: "citeguard",
        awardLabel: "Best Browser-Local BibTeX & Retraction Auditor (Maker Tool)",
        whyItWon:
          "Disclosure: CiteGuard is a LabBench ecosystem maker tool. It runs locally in your browser alongside Overleaf, Google Scholar, arXiv, and IEEE Xplore to flag retracted papers, hallucinated DOIs, and arXiv preprints that have published journal versions without uploading your manuscript to a cloud server.",
        keyLimitation:
          "Bulk multi-file project audits require a Pro license, and it focuses on browser/Overleaf workflows rather than automated CI pipelines.",
        bestForLine:
          "Overleaf and browser-based STEM researchers who want fast, private retraction and arXiv-upgrade checks before submission.",
      },
      {
        rank: 2,
        toolSlug: "citecheck-bibtex",
        awardLabel: "Best Automated `.bib` Verifier for VS Code & CI (Maker Tool)",
        whyItWon:
          "Disclosure: CiteCheck BibTeX is a LabBench ecosystem maker tool. It validates local `.bib` files directly inside VS Code or from the CLI against live Crossref, arXiv, and bibliographic metadata, flagging broken keys, mismatched years, and fabricated entries right in your editor.",
        keyLimitation:
          "Built specifically for local `.bib` repositories; researchers working strictly in Microsoft Word or Google Docs will get more value from Zotero or scite.",
        bestForLine:
          "Git-native LaTeX authors and labs that want repeatable BibTeX verification in VS Code or pre-submission CI checks.",
      },
      {
        rank: 3,
        toolSlug: "scite",
        awardLabel: "Best for Deep Citation Context & Contrasting Claims",
        whyItWon:
          "Beyond simple retraction flags, scite's Reference Check inspects an uploaded manuscript's bibliography and surfaces whether cited papers have been contradicted, corrected, or issued editorial expressions of concern.",
        keyLimitation:
          "Requires a paid subscription for full Reference Check reports and does not directly repair malformed `.bib` syntax or upgrade arXiv keys.",
        bestForLine:
          "Checking whether the empirical claims behind your citations have been challenged or replicated by subsequent studies.",
      },
      {
        rank: 4,
        toolSlug: "zotero",
        awardLabel: "Best Always-On Retraction Alerts Inside Your Library",
        whyItWon:
          "Zotero's built-in Retraction Watch integration automatically flags retracted papers across your entire reference library and warns you again if you attempt to cite one in Word or Google Docs.",
        keyLimitation:
          "Does not audit arbitrary pasted `.bib` files for LLM-hallucinated metadata unless each item is imported and matched inside Zotero first.",
        bestForLine:
          "Long-term PhD and lab reference libraries that need passive, zero-cost retraction monitoring over years.",
      },
      {
        rank: 5,
        toolSlug: "semantic-scholar",
        awardLabel: "Best Free Manual Cross-Check & API Backbone",
        whyItWon:
          "Semantic Scholar provides fast, free verification of exact titles, author lists, publication venues, and arXiv-to-venue links—both through its web UI and via scriptable REST APIs.",
        keyLimitation:
          "No turnkey `.bib` file scanner out of the box; you either check suspicious entries manually or wire up your own verification script.",
        bestForLine:
          "Spot-checking questionable citations for free or building custom programmatic citation verification pipelines.",
      },
      {
        rank: 6,
        toolSlug: "originality-ai",
        awardLabel: "Best Complementary Editorial & Plagiarism Pre-Screen",
        whyItWon:
          "While not a BibTeX validator, Originality.ai pairs fact-checking signals with plagiarism and AI-text screening—useful for editorial teams reviewing multi-author drafts where unverified AI prose may have slipped in.",
        keyLimitation:
          "AI-detection scores can produce false positives on heavily edited non-native English STEM writing and should never be used as sole proof of misconduct.",
        bestForLine:
          "Journal editors and PIs running a broader pre-submission integrity sweep alongside deterministic DOI/retraction checks.",
      },
    ],
    relatedComparisonSlugs: [
      "citeguard-vs-citecheck-bibtex",
      "scite-vs-elicit",
      "originality-ai-vs-gptzero",
    ],
    relatedAnswerSlugs: [
      "how-to-check-if-a-bibtex-citation-is-retracted-or-fake",
      "best-free-bibtex-retraction-and-doi-audit-tools",
      "how-to-upgrade-arxiv-preprint-citations-to-published-journal-bibtex",
    ],
    faqs: [
      {
        question: "Why are CiteGuard and CiteCheck BibTeX both listed in this guide?",
        answer:
          "Both are LabBench ecosystem maker tools—disclosed openly here—built for different workflows. CiteGuard runs browser-locally for Overleaf, Google Scholar, and web-based BibTeX auditing, whereas CiteCheck BibTeX runs locally inside VS Code and CI/CLI pipelines.",
      },
      {
        question: "Can an AI detector tell me if my bibliography has hallucinated citations?",
        answer:
          "No. Text classifiers look at writing style, not bibliographic truth. To catch hallucinated DOIs, wrong years, or fake co-author combinations, you must use a deterministic metadata verifier that cross-checks every entry against Crossref, Retraction Watch, Semantic Scholar, or arXiv.",
      },
      {
        question: "How does Zotero detect retracted papers?",
        answer:
          "Zotero syncs directly with the Retraction Watch database (now openly maintained via Crossref) and displays a prominent red banner on any retracted item in your library or document bibliography.",
      },
      {
        question: "Should I upgrade arXiv citations to published journal versions before submitting?",
        answer:
          "Yes. Reviewers routinely flag stale arXiv citations when the peer-reviewed journal or conference version already exists, because page numbers, theorem numbering, and experimental tables often change during peer review.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-mcp-servers-for-coding-agents-2026",
    title: "Best MCP Servers for Coding Agents in 2026",
    shortTitle: "Best MCP Servers for Coding Agents",
    metaDescription:
      "Tested 2026 guide to the best Model Context Protocol (MCP) servers for Claude Code, Codex CLI, Cline, and Cursor: GitHub MCP, Context7, Playwright MCP, and more.",
    pillar: "developer",
    categoryLabel: "MCP Servers & Agent Tooling",
    testedVerdict:
      "Adding too many MCP servers bloats tool schemas and slows down every turn, so high-signal setups stick to three to five core servers. GitHub MCP Server and Context7 deliver the highest daily ROI for shipping real code, while Playwright MCP turns coding agents into end-to-end UI verifiers that actually inspect rendered DOM state.",
    testingNotes:
      "We connected each MCP server to Claude Code, Cursor, Windsurf, and Cline across TypeScript, Python, and LaTeX repositories, measuring tool-definition context-token overhead (~400–700 tokens for Context7 vs 4,000–8,000+ tokens for unfiltered multi-tool servers), minimal-permission .mcp.json scoping, auth reliability, and error recovery on large payloads. For scientific repos, we also paired IDE workflows with Open VSX extensions LaTeX Preflight and CiteCheck BibTeX so manuscript checks run locally without bloating MCP tool schemas.",
    picks: [
      {
        rank: 1,
        toolSlug: "github-mcp-server",
        awardLabel: "Best Overall for Repository, Issue & PR Workflows",
        whyItWon:
          "GitHub's official MCP server gives coding agents structured, audited access to issues, pull requests, review threads, code search, and CI status without brittle shell scraping.",
        keyLimitation:
          "Exposing full write scopes increases blast radius; production teams should scope personal access tokens or GitHub App permissions tightly to target repos.",
        bestForLine:
          "Triaging issues, reading PR review comments, and automating branch-to-PR workflows inside Claude Code or Cline.",
      },
      {
        rank: 2,
        toolSlug: "context7",
        awardLabel: "Best for Up-to-Date Library Docs Without Hallucinations",
        whyItWon:
          "Context7 injects version-accurate documentation and real code examples for fast-moving frameworks (Next.js, Tailwind, Pydantic, Supabase) directly into context, eliminating outdated training-cutoff APIs.",
        keyLimitation:
          "Coverage is strongest for popular open-source libraries; niche internal SDKs or very obscure packages may still require reading source files directly.",
        bestForLine:
          "Preventing deprecated method signatures and version-mismatch bugs when building with rapidly evolving libraries.",
      },
      {
        rank: 3,
        toolSlug: "playwright-mcp",
        awardLabel: "Best for Live Browser Testing & UI Verification",
        whyItWon:
          "Maintained by Microsoft, Playwright MCP lets coding agents drive a real browser using structured accessibility snapshots rather than fragile pixel coordinates, verifying layouts, forms, and console errors directly.",
        keyLimitation:
          "Spawning headless or headed Chromium instances consumes noticeable RAM and adds latency if left running across unrelated backend edits.",
        bestForLine:
          "End-to-end frontend verification, reproducing interactive bugs, and inspecting authenticated web apps.",
      },
      {
        rank: 4,
        toolSlug: "mcp-reference-servers",
        awardLabel: "Best Foundational Toolkit for Filesystem, Git & Memory",
        whyItWon:
          "The official Model Context Protocol reference repository provides battle-tested, clean implementations for filesystem boundaries, Git inspection, Fetch, and persistent knowledge-graph memory.",
        keyLimitation:
          "Some coding agents (like Claude Code) already ship native file and shell tools, so enabling overlapping reference servers can add redundant schema tokens.",
        bestForLine:
          "Standardizing safe local tool access for custom MCP clients, lightweight IDEs, and desktop agents.",
      },
      {
        rank: 5,
        toolSlug: "desktop-commander-mcp",
        awardLabel: "Best for Local Terminal & Process Control in Desktop Clients",
        whyItWon:
          "Desktop Commander bridges MCP clients that lack native shell execution (such as Claude Desktop) to local terminal sessions, file diffs, and long-running background processes.",
        keyLimitation:
          "Full local shell access carries real security risk if paired with untrusted prompts or web content; always enforce directory restrictions and command approvals.",
        bestForLine:
          "Turning desktop chat clients into capable local dev-ops and file-automation workspaces.",
      },
      {
        rank: 6,
        toolSlug: "sequential-thinking-mcp",
        awardLabel: "Best Lightweight Helper for Structured Multi-Step Planning",
        whyItWon:
          "Sequential Thinking provides an explicit scratchpad tool that lets agents branch, revise, and track hypotheses step by step during complex refactors or root-cause debugging.",
        keyLimitation:
          "Modern frontier reasoning models already perform strong internal chain-of-thought, so this server mainly shines with smaller, local, or non-reasoning models.",
        bestForLine:
          "Boosting architectural planning reliability when running open-weight or fast non-reasoning coding models.",
      },
    ],
    relatedComparisonSlugs: [
      "context7-vs-github-mcp",
      "composio-vs-fastmcp",
      "smithery-vs-glama",
      "claude-code-vs-codex-cli",
      "cline-vs-continue",
    ],
    relatedAnswerSlugs: [
      "best-mcp-servers-for-local-codebases-and-research-pdfs",
      "how-to-connect-an-mcp-server-to-claude-code-and-cursor",
      "best-mcp-registries-and-directories-for-discovering-verified-servers",
    ],
    faqs: [
      {
        question: "How many MCP servers should I enable in a coding agent at once?",
        answer:
          "Keep active servers to roughly 3 to 5 per workspace. Every enabled MCP server injects its tool schemas into the system prompt, which eats context window budget and can degrade tool-selection accuracy when dozens of overlapping tools are loaded.",
      },
      {
        question: "Does Context7 replace reading local `node_modules` or source code?",
        answer:
          "Context7 is ideal for quick, version-pinned API docs and idiomatic usage patterns. When debugging an edge-case bug inside a dependency, reading the exact installed source file in your repo is still authoritative.",
      },
      {
        question: "Is Playwright MCP better than screenshot-based computer use for web dev?",
        answer:
          "Yes, for web development and QA. Playwright MCP operates on the browser's structured accessibility tree and DOM, making element clicks, form fills, and console log checks far faster and more deterministic than vision-only pixel clicking.",
      },
      {
        question: "Where can I safely discover vetted third-party MCP servers?",
        answer:
          "Start with official vendor repositories (GitHub, Microsoft Playwright, Anthropic reference servers) and vetted directories like Smithery or Glama, and always audit the source repo before granting filesystem or API-token permissions.",
      },
      {
        question: "How should I structure a minimal-permission .mcp.json for Cursor, Windsurf, and Claude Code?",
        answer:
          "Keep project-scoped .mcp.json files to 3–5 servers, enable read-only flags or narrowed --toolsets (e.g., repos,issues,pull_requests on GitHub MCP) to cut thousands of schema tokens, store secrets in environment variables rather than committed JSON, and offload static LaTeX/BibTeX checks to local Open VSX extensions like LaTeX Preflight and CiteCheck BibTeX.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-local-offline-ai-coding-assistants-2026",
    title: "Best Local & Offline AI Coding Assistants in 2026",
    shortTitle: "Best Local & Offline AI Coding Assistants",
    metaDescription:
      "2026 benchmark of the best local, open-source, and BYOK AI coding assistants: Aider, Continue, Cline, Roo Code, Claude Code, and Codex CLI.",
    pillar: "developer",
    categoryLabel: "AI Coding Agents & IDEs",
    testedVerdict:
      "For strict air-gapped or local-model coding via Ollama, vLLM, or LM Studio, Aider (terminal) and Continue (IDE) remain the most dependable open-source choices. When your privacy bar allows BYOK enterprise endpoints or zero-retention APIs alongside local execution, Cline, Roo Code, Claude Code, and Codex CLI deliver dramatically higher multi-file autonomy.",
    testingNotes:
      "We tested each assistant on a 12-file Python/TypeScript benchmark repository under two regimes: fully offline with local 32B-class coding weights via Ollama/vLLM, and local-harness + BYOK cloud API. We measured edit-apply reliability, Git cleanliness, context-window discipline, and offline startup behavior.",
    picks: [
      {
        rank: 1,
        toolSlug: "aider",
        awardLabel: "Best Overall Open-Source Terminal Pair Programmer",
        whyItWon:
          "Aider's tree-sitter repo map, clean search/replace diff formats, automatic Git commits, and first-class Ollama/vLLM support make it the highest-precision open-source coding assistant in the terminal.",
        keyLimitation:
          "Fully offline local models under 32B parameters still struggle with complex multi-file diffs compared to frontier cloud APIs, requiring tighter file scoping with `/add`.",
        bestForLine:
          "Developers and lab engineers who want Git-native, scriptable coding assistance with full local-model or BYOK freedom.",
      },
      {
        rank: 2,
        toolSlug: "continue",
        awardLabel: "Best Local IDE Autocomplete & Chat Extension",
        whyItWon:
          "Continue brings tab autocomplete, inline edits, and repo-aware chat into VS Code and JetBrains while letting you route autocomplete to a fast local model (like Qwen2.5-Coder on Ollama) and chat to any local or enterprise endpoint.",
        keyLimitation:
          "Autonomous multi-step agent loops are less mature out of the box than dedicated agentic extensions like Cline or Roo Code.",
        bestForLine:
          "Teams that need private, zero-telemetry tab autocomplete inside VS Code or JetBrains IDEs.",
      },
      {
        rank: 3,
        toolSlug: "cline",
        awardLabel: "Best Open-Source Agentic VS Code Extension",
        whyItWon:
          "Cline runs a transparent, human-in-the-loop coding agent directly in VS Code with file editing, terminal execution, browser checks, MCP support, and full Ollama/LM Studio/OpenAI-compatible endpoint routing.",
        keyLimitation:
          "Agentic tool-calling loops consume large token volumes quickly, and smaller local models can loop or stall without strong tool-calling fine-tuning.",
        bestForLine:
          "Engineers who want full IDE visibility, step-by-step approval gates, and complete control over which local or BYOK model runs.",
      },
      {
        rank: 4,
        toolSlug: "roo-code",
        awardLabel: "Best Customizable Multi-Mode Local Agent",
        whyItWon:
          "Forked from Cline and rapidly evolved, Roo Code adds custom agent modes (Architect, Code, Debug, Ask), per-mode model routing, and fine-grained auto-approval rules for power users.",
        keyLimitation:
          "Higher configuration surface area means you spend more time tuning mode prompts and model routing compared to simpler defaults.",
        bestForLine:
          "Power users mixing a strong reasoning model for architecture with a fast local or low-cost model for routine implementation.",
      },
      {
        rank: 5,
        toolSlug: "claude-code",
        awardLabel: "Best Local-Execution CLI Agent (Cloud & Enterprise BYOK)",
        whyItWon:
          "Claude Code runs locally in your terminal against your real shell, Git history, and MCP servers—delivering top-tier multi-file refactoring and debugging without forcing you into a proprietary IDE fork.",
        keyLimitation:
          "Not offline-capable with local Ollama weights; requires Anthropic API, Bedrock, Vertex AI, or a Claude subscription for model inference.",
        bestForLine:
          "Developers who want maximum terminal autonomy with local repo execution and enterprise zero-retention cloud inference.",
      },
      {
        rank: 6,
        toolSlug: "codex-cli",
        awardLabel: "Best Open-Source Sandboxed Terminal Agent",
        whyItWon:
          "OpenAI's open-source Codex CLI combines OS-level sandboxing (Seatbelt/Landlock), clean patch application, and support for OpenAI-compatible local or custom providers in a fast Rust/CLI package.",
        keyLimitation:
          "Best-in-class reasoning performance relies on OpenAI's cloud models; pointing it at smaller local weights noticeably reduces autonomous test-fix success rates.",
        bestForLine:
          "Security-conscious terminal workflows that want strict OS sandboxing around agent shell execution.",
      },
    ],
    relatedComparisonSlugs: [
      "cline-vs-continue",
      "cline-vs-roo-code",
      "claude-code-vs-codex-cli",
      "windsurf-vs-aider",
    ],
    relatedAnswerSlugs: [
      "best-local-and-open-source-ai-coding-agents",
      "best-local-offline-ai-tools-for-sensitive-lab-data",
      "claude-code-vs-codex-cli-vs-aider-for-terminal-research-coding",
    ],
    faqs: [
      {
        question: "Which assistants work 100% offline with zero internet access?",
        answer:
          "Aider, Continue, Cline, and Roo Code all run 100% offline when pointed at a local inference server such as Ollama, vLLM, or LM Studio. Claude Code requires cloud or enterprise-VPC inference (Anthropic, AWS Bedrock, or Google Vertex AI).",
      },
      {
        question: "How much VRAM do I need for a genuinely useful local coding model?",
        answer:
          "For fast tab autocomplete in Continue, a 7B–14B coding model runs smoothly on 8–16 GB VRAM or Apple Silicon unified memory. For multi-file agentic editing in Aider or Cline, plan for at least 24–48 GB of memory to run quantized 32B+ models reliably.",
      },
      {
        question: "What is the practical difference between Cline and Roo Code?",
        answer:
          "Both are open-source VS Code agent extensions with strong BYOK and local-model support. Cline favors a cleaner, lower-config default workflow, whereas Roo Code adds custom modes, per-mode model switching, and deeper automation controls.",
      },
      {
        question: "Do local-execution CLI agents upload my whole codebase?",
        answer:
          "No. Local CLI agents like Aider, Claude Code, and Codex CLI keep files on your machine and only send the specific file slices, diffs, or search outputs needed for the current prompt to whichever local or cloud endpoint you configure.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-pdf-to-latex-and-math-ocr-tools-2026",
    title: "Best PDF-to-LaTeX & Math OCR Tools in 2026",
    shortTitle: "Best PDF-to-LaTeX & Math OCR Tools",
    metaDescription:
      "Tested 2026 ranking of the best PDF-to-LaTeX and math OCR tools: Mathpix, MinerU, Marker PDF, TeXClip, and Pandoc for academic papers and AI math export.",
    pillar: "stem",
    categoryLabel: "LaTeX, Math & PDF Extraction",
    testedVerdict:
      "Mathpix remains the accuracy benchmark for handwritten equations, dense multi-column journal tables, and screenshot-to-LaTeX snippets. For free, open-source batch PDF parsing on your own GPU, MinerU and Marker PDF have closed most of the gap—while TeXClip (disclosed here as a LabBench ecosystem maker tool) solves the separate headache of exporting ChatGPT and Claude math cleanly into Word `.docx` and Overleaf `.tex`.",
    testingNotes:
      "Disclosure: TeXClip is a LabBench ecosystem maker tool; it is ranked specifically for AI-chat-to-LaTeX/Word export rather than scanned-PDF OCR. We tested PDF parsers on 15 challenging STEM documents: two-column IEEE PDFs, multi-line aligned matrix equations, complex borderless tables, and scanned handwritten derivation notes.",
    picks: [
      {
        rank: 1,
        toolSlug: "mathpix",
        awardLabel: "Best Overall Accuracy for Equations & Handwritten Math",
        whyItWon:
          "Mathpix Snip and its PDF API still lead on difficult edge cases—nested matrices, chemical structures, multi-column tables, and messy whiteboard handwriting—with instant export to LaTeX, DOCX, and Markdown.",
        keyLimitation:
          "Strict monthly snip and PDF-page limits on the free tier, and cloud processing makes it unsuitable for confidential or air-gapped lab documents.",
        bestForLine:
          "Researchers who need the highest possible one-shot OCR accuracy on dense math, tables, and handwritten notes.",
      },
      {
        rank: 2,
        toolSlug: "mineru",
        awardLabel: "Best Open-Source PDF-to-Markdown/LaTeX Parser for STEM Papers",
        whyItWon:
          "MinerU (OpenDataLab) excels at preserving two-column academic reading order, stripping running headers/footers, extracting tables, and converting display formulas into clean LaTeX Markdown completely locally.",
        keyLimitation:
          "Requires a modern GPU (or patience on CPU) and Python environment setup; scanned low-DPI PDFs still need occasional manual formula touch-ups.",
        bestForLine:
          "Batch-converting hundreds of arXiv or IEEE PDFs into clean LLM/RAG Markdown and LaTeX without per-page API fees.",
      },
      {
        rank: 3,
        toolSlug: "marker-pdf",
        awardLabel: "Best Fast Local Batch Converter for Mixed Technical PDFs",
        whyItWon:
          "Marker PDF delivers strong throughput and clean Markdown/JSON/HTML output with optional LLM-assisted table and equation refinement, running locally on GPU or Apple Silicon.",
        keyLimitation:
          "Complex multi-span LaTeX tables and heavily stylized journal layouts can require enabling its optional LLM post-processing pass for peak accuracy.",
        bestForLine:
          "Developers and ML engineers building high-throughput local PDF ingestion pipelines for technical documentation and papers.",
      },
      {
        rank: 4,
        toolSlug: "texclip",
        awardLabel: "Best for Exporting AI Chat Math to Word & Overleaf (Maker Tool)",
        whyItWon:
          "Disclosure: TeXClip is a LabBench ecosystem maker tool. Instead of OCRing PDFs, it fixes broken `$`/`\\[` delimiters from ChatGPT, Claude, and Perplexity locally in your browser and exports native Word `.docx` equations, Overleaf `.tex`, and Obsidian Markdown.",
        keyLimitation:
          "Built for AI-generated math and Markdown threads, not for scanning rasterized PDFs or handwritten images.",
        bestForLine:
          "Students and researchers moving equations and tables from ChatGPT or Claude into Word or Overleaf without mangled formatting.",
      },
      {
        rank: 5,
        toolSlug: "pandoc",
        awardLabel: "Best Universal Converter Between LaTeX, Markdown & DOCX",
        whyItWon:
          "Once math is extracted into clean Markdown or LaTeX, Pandoc reliably transforms it across `.tex`, `.docx` (native OMML equations), HTML, and EPUB with zero cloud lock-in.",
        keyLimitation:
          "Pandoc does not perform visual OCR on PDFs; it converts structured text formats rather than reconstructing layouts from raw PDF streams.",
        bestForLine:
          "Post-processing extracted Markdown/LaTeX into submission-ready `.tex` or co-author-friendly `.docx` files.",
      },
    ],
    relatedComparisonSlugs: [
      "mathpix-vs-mineru",
      "texclip-vs-mathpix",
      "mineru-vs-marker-pdf",
    ],
    relatedAnswerSlugs: [
      "how-to-convert-pdf-equations-and-tables-to-latex",
      "best-pdf-to-markdown-and-latex-parsers-for-multi-column-papers",
      "how-to-convert-chatgpt-and-claude-math-to-word-and-latex",
    ],
    faqs: [
      {
        question: "Is MinerU or Marker PDF good enough to replace Mathpix?",
        answer:
          "For digitally born two-column arXiv and journal PDFs, MinerU and Marker PDF now handle 90%+ of layouts and equations locally for free. Mathpix still wins on messy handwriting, chemical diagrams, and quick desktop screenshot snips.",
      },
      {
        question: "How is TeXClip different from Mathpix?",
        answer:
          "Mathpix is a visual OCR engine for images and PDFs. TeXClip (a LabBench ecosystem maker tool) operates directly on text and rendered math inside ChatGPT, Claude, and Perplexity to export clean `.docx` OMML equations, Overleaf `.tex`, and Markdown locally.",
      },
      {
        question: "Why do standard PDF copy-paste tools mangle two-column academic papers?",
        answer:
          "PDF stores positioned glyphs rather than logical reading order or semantic math trees. Dedicated layout-aware parsers like Mathpix, MinerU, and Marker PDF run document-layout detection first so column text, footnotes, and equations stay intact.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-reference-managers-for-phd-and-ieee-2026",
    title: "Best Reference Managers for PhD & IEEE Writing in 2026",
    shortTitle: "Best Reference Managers for PhD & IEEE",
    metaDescription:
      "2026 comparison of the best reference managers for PhD theses and IEEE/LaTeX papers: Zotero, Paperpile, JabRef, EndNote, ReadCube Papers, and Mendeley.",
    pillar: "stem",
    categoryLabel: "Reference & Citation Management",
    testedVerdict:
      "Zotero paired with Better BibTeX is the undisputed best overall reference manager for PhD students and IEEE authors—open source, endlessly extensible, and free of vendor lock-in. Paperpile wins if your lab lives inside Google Docs and Chrome, while JabRef remains the purest native `.bib` editor for LaTeX-only writers.",
    testingNotes:
      "We tested each manager with a 1,500-paper STEM library containing IEEE conference proceedings, arXiv preprints, and multi-author journal articles. We evaluated BibTeX key stability, title-case protection for acronyms (e.g., `{IEEE}`, `{LLM}`), Overleaf/Word plugin speed, and Retraction Watch integration.",
    picks: [
      {
        rank: 1,
        toolSlug: "zotero",
        awardLabel: "Best Overall for PhD Theses & LaTeX/IEEE",
        whyItWon:
          "Zotero 7 delivers a fast native PDF reader, built-in Retraction Watch alerts, and—via the Better BibTeX plugin—auto-updating `.bib` exports with deterministic citekeys and Overleaf/VS Code sync.",
        keyLimitation:
          "Free cloud attachment storage caps at 300 MB, so large PDF libraries require either a paid Zotero storage plan or WebDAV/local-link syncing.",
        bestForLine:
          "PhD candidates, LaTeX authors, and anyone who wants long-term open-source ownership of their bibliography.",
      },
      {
        rank: 2,
        toolSlug: "paperpile",
        awardLabel: "Best for Google Docs & Chrome-First Labs",
        whyItWon:
          "Paperpile offers the smoothest Google Docs citation plugin on the market, automatic Google Drive PDF syncing, and clean one-click BibTeX export for Overleaf.",
        keyLimitation:
          "No permanent free tier beyond its trial, and its ecosystem is tightly coupled to Chrome and Google Workspace workflows.",
        bestForLine:
          "Collaborative biomedical and CS groups drafting manuscripts in Google Docs before final formatting.",
      },
      {
        rank: 3,
        toolSlug: "jabref",
        awardLabel: "Best Native BibTeX & BibLaTeX Manager",
        whyItWon:
          "JabRef uses `.bib` as its native file format rather than an export target, giving IEEE and LaTeX authors direct control over entry fields, journal abbreviations, duplicate merging, and Git diffs.",
        keyLimitation:
          "Less polished PDF annotation and weaker Word/Google Docs integration compared to Zotero or Paperpile.",
        bestForLine:
          "LaTeX purists who keep their `.bib` file directly inside a Git repository alongside their `.tex` manuscript.",
      },
      {
        rank: 4,
        toolSlug: "endnote",
        awardLabel: "Best for Legacy Institutional & Medical Journal Workflows",
        whyItWon:
          "EndNote ships thousands of publisher-maintained output styles, handles massive Word manuscripts reliably, and is pre-licensed at many medical schools and pharma organizations.",
        keyLimitation:
          "Expensive without an institutional license, proprietary database format, and clunky BibTeX export compared to Zotero or JabRef.",
        bestForLine:
          "Clinical, pharma, and university teams standardized on EndNote + Microsoft Word journal templates.",
      },
      {
        rank: 5,
        toolSlug: "readcube-papers",
        awardLabel: "Best Enhanced PDF Reading & Discovery Experience",
        whyItWon:
          "ReadCube Papers shines as a visual reading workspace with clickable inline citations, supplement linking, and clean cross-device PDF sync across desktop and iPad.",
        keyLimitation:
          "Subscription-only after trial and less flexible for automated LaTeX/BibTeX key customization than Zotero + Better BibTeX.",
        bestForLine:
          "Researchers who prioritize a polished PDF reading and annotation experience over deep `.bib` scripting.",
      },
      {
        rank: 6,
        toolSlug: "mendeley",
        awardLabel: "Best Basic Free Option for Elsevier-Heavy Word Users",
        whyItWon:
          "Mendeley Reference Manager provides 2 GB of free cloud PDF storage and straightforward Microsoft Word citing with tight Elsevier/Scopus metadata integration.",
        keyLimitation:
          "Removed legacy local BibTeX auto-sync and open plugin extensibility in its modern rewrite, making it far less attractive for LaTeX and power users than Zotero.",
        bestForLine:
          "Undergraduates or Word-only researchers who want simple cloud PDF sync without configuring plugins.",
      },
    ],
    relatedComparisonSlugs: [
      "zotero-vs-paperpile",
      "zotero-vs-endnote",
      "zotero-vs-mendeley",
    ],
    relatedAnswerSlugs: [
      "zotero-vs-paperpile-vs-mendeley-for-phd-thesis-writing",
      "how-to-fix-broken-capitalization-and-duplicate-keys-in-bibtex",
      "how-to-give-an-ai-coding-agent-access-to-zotero-and-papers",
    ],
    faqs: [
      {
        question: "Why is Zotero + Better BibTeX recommended over plain Zotero for IEEE papers?",
        answer:
          "Plain Zotero exports `.bib` files manually and can change citation keys or drop braces around acronyms. Better BibTeX locks citation keys permanently, auto-exports updated `.bib` files on every edit, and protects capitalization for IEEE acronyms.",
      },
      {
        question: "Can I migrate my library from Mendeley or EndNote to Zotero without losing PDFs?",
        answer:
          "Yes. Zotero includes a built-in Mendeley online importer and supports EndNote XML imports that preserve folder collections, metadata, and linked PDF attachments.",
      },
      {
        question: "Which reference manager works best with Overleaf?",
        answer:
          "Zotero (via Overleaf's native Zotero link or Git + Better BibTeX) and Paperpile (via live BibTeX URLs) offer the cleanest Overleaf workflows. JabRef is ideal if you sync Overleaf via Git.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-ai-workflow-automation-tools-2026",
    title: "Best AI Workflow Automation Tools (n8n, Make & More) in 2026",
    shortTitle: "Best AI Workflow Automation Tools",
    metaDescription:
      "2026 guide to the best AI workflow automation and web-scraping tools: n8n, Make, Firecrawl, Apify, Pipedream, and Zapier tested on real agent pipelines.",
    pillar: "developer",
    categoryLabel: "Web Scraping & Workflow Automation",
    testedVerdict:
      "n8n is the clear winner for technical teams and researchers building AI workflows: you can self-host it for near-zero marginal cost, wire up native LLM/MCP agent nodes, and drop into JavaScript or Python whenever visual nodes fall short. Pair n8n or Make with Firecrawl for clean LLM-ready Markdown ingestion, or choose Pipedream when you prefer code-first serverless triggers.",
    testingNotes:
      "We built the same production workflow—daily arXiv + web monitoring, structured LLM extraction, deduplication, and Slack/Notion alerting—across all six platforms. We benchmarked 10,000 AI-node executions/month billing (self-hosted n8n on a $10/mo VPS vs per-execution n8n Cloud vs per-operation Make and per-task Zapier multipliers), compared native AI Agent and MCP Client/Server node ergonomics, and tested error-retry visibility and webhook reliability.",
    picks: [
      {
        rank: 1,
        toolSlug: "n8n",
        awardLabel: "Best Overall for AI Agents & Self-Hosted Cost Control",
        whyItWon:
          "n8n combines a visual node canvas with native AI Agent, memory, vector-store, and MCP nodes—plus full Docker self-hosting that avoids per-operation tax on high-volume loops.",
        keyLimitation:
          "Self-hosting requires managing your own server, backups, and upgrades, and non-technical users face a steeper learning curve than Zapier.",
        bestForLine:
          "Developers, labs, and technical ops teams running high-volume LLM pipelines and custom research alerts.",
      },
      {
        rank: 2,
        toolSlug: "make",
        awardLabel: "Best Visual No-Code Builder for Complex Branching",
        whyItWon:
          "Make's visual scenario canvas handles iterators, aggregators, routers, and JSON transformations far more cleanly—and at a much lower per-operation price—than Zapier.",
        keyLimitation:
          "Cannot be self-hosted for strict on-prem data residency, and deeply nested error-handling logic is harder to version-control than code.",
        bestForLine:
          "Operations teams and solo builders who want rich visual branching and HTTP/LLM integrations without managing servers.",
      },
      {
        rank: 3,
        toolSlug: "firecrawl",
        awardLabel: "Best Web-to-Markdown Ingestion Engine for LLM Workflows",
        whyItWon:
          "Firecrawl turns messy JavaScript-rendered websites and full documentation trees into clean, citation-ready Markdown and structured JSON that drops straight into n8n, Make, or RAG pipelines.",
        keyLimitation:
          "Focused on web crawling and extraction rather than general SaaS orchestration; you still pair it with an orchestrator like n8n or Pipedream.",
        bestForLine:
          "Feeding live documentation, competitor pages, and web sources into AI agents without writing brittle BeautifulSoup scrapers.",
      },
      {
        rank: 4,
        toolSlug: "apify",
        awardLabel: "Best Marketplace for Heavy-Duty & Anti-Bot Scraping",
        whyItWon:
          "Apify offers thousands of ready-made Actors for Google Scholar, LinkedIn, e-commerce, and social platforms backed by managed residential proxies and headless browser scaling.",
        keyLimitation:
          "Compute-unit and proxy billing can spike unexpectedly on unthrottled crawls, and third-party community Actors vary in maintenance quality.",
        bestForLine:
          "Large-scale structured web extraction from JS-heavy or anti-bot targets that simple HTTP fetchers cannot touch.",
      },
      {
        rank: 5,
        toolSlug: "pipedream",
        awardLabel: "Best Code-First Serverless Automation Platform",
        whyItWon:
          "Pipedream lets developers mix managed OAuth triggers across 2,000+ apps with full Node.js, Python, Go, or Bash steps—importing any npm or PyPI package directly inside a workflow.",
        keyLimitation:
          "Less approachable for non-coders than Make or Zapier, and cold-start limits apply on lower tiers for latency-sensitive endpoints.",
        bestForLine:
          "Software engineers who want managed SaaS auth and webhooks without fighting visual JSON mappers.",
      },
      {
        rank: 6,
        toolSlug: "zapier",
        awardLabel: "Best Breadth of Plug-and-Play SaaS Integrations",
        whyItWon:
          "Zapier still leads in sheer connector breadth (7,000+ SaaS apps) and dead-simple setup for linear trigger-action automations across business tools.",
        keyLimitation:
          "Per-task pricing becomes very expensive once you add looping, multi-step AI enrichment, or high-frequency polling compared to n8n or Make.",
        bestForLine:
          "Non-technical teams connecting niche business SaaS apps with low-volume, straightforward automations.",
      },
    ],
    relatedComparisonSlugs: [
      "n8n-vs-make",
      "n8n-vs-activepieces",
      "make-vs-zapier",
      "n8n-vs-pipedream",
      "firecrawl-vs-apify",
    ],
    relatedAnswerSlugs: [
      "n8n-vs-make-vs-zapier-for-ai-research-and-alert-workflows",
      "how-to-automate-daily-arxiv-and-journal-alerts-with-n8n-or-make",
      "best-ai-scraping-and-automation-stacks-for-researchers",
    ],
    faqs: [
      {
        question: "When should I pick n8n over Make?",
        answer:
          "Choose n8n if you want self-hosting, data privacy, native AI agent/MCP nodes, or high-volume loops where per-operation SaaS billing would blow up your budget. Choose Make if you want a managed cloud canvas with zero DevOps maintenance.",
      },
      {
        question: "How do Firecrawl and Apify fit into n8n or Make workflows?",
        answer:
          "n8n and Make orchestrate triggers, LLM calls, and destinations, while Firecrawl and Apify handle the hard web-scraping step—rendering JavaScript, bypassing layout clutter, and returning clean Markdown or JSON over HTTP.",
      },
      {
        question: "Is n8n really free to self-host?",
        answer:
          "n8n's Community Edition is free to self-host under its Sustainable Use License on a modest $5–$10/month VPS. Enterprise features like SSO, external secrets vaults, and multi-environment Git sync require a paid license.",
      },
      {
        question: "How much does a 10,000-step AI workflow cost per month across n8n, Make, and Zapier?",
        answer:
          "At 10,000 AI-node steps/month (e.g., 1,000 runs × 10 looped steps), self-hosted n8n costs ~$5–$15/month in VPS compute plus raw LLM API tokens, n8n Cloud bills per workflow execution (~$24/mo Starter covers 2,500 executions regardless of inner loop steps), Make's Core plan (~$10.59/mo) covers 10,000 operations cleanly, while Zapier's per-task tiers climb sharply once multi-step loops and AI enrichment steps multiply.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-scientific-figure-and-diagram-tools-2026",
    title: "Best Scientific Figure & Diagram Tools in 2026",
    shortTitle: "Best Scientific Figure & Diagram Tools",
    metaDescription:
      "2026 guide to the best scientific figure and diagram tools for papers: TikZ/PGF, BioRender, Excalidraw, Mermaid Live, and Overleaf.",
    pillar: "stem",
    categoryLabel: "STEM Visualization & Diagrams",
    testedVerdict:
      "Publication-grade figures depend on your discipline. TikZ/PGF remains unmatched for crisp, font-matched vector diagrams inside LaTeX math and CS papers, while BioRender is the gold standard for life-science pathways and graphical abstracts. For fast architecture schematics and reproducible docs, Excalidraw and Mermaid Live dramatically cut iteration time.",
    testingNotes:
      "We created three representative figures—a neural architecture block diagram, a cellular signaling pathway, and a state-machine workflow—across each tool, checking vector PDF/SVG export quality, font consistency with Computer Modern/Times, Git versionability, and journal licensing terms.",
    picks: [
      {
        rank: 1,
        toolSlug: "tikz-pgf",
        awardLabel: "Best Overall for Publication-Grade LaTeX Vector Figures",
        whyItWon:
          "TikZ and PGFPlots compile directly inside LaTeX with exact document fonts, crisp infinite-zoom vectors, native math labels, and plain-text source code that diffs cleanly in Git and pairs well with LLM code generation.",
        keyLimitation:
          "Steep manual syntax curve for complex organic illustrations, and heavy PGFPlots datasets can slow down LaTeX compiles unless externalized.",
        bestForLine:
          "Math, physics, EE, and ML papers requiring exact typography and reproducible code-defined vector schematics.",
      },
      {
        rank: 2,
        toolSlug: "biorender",
        awardLabel: "Best for Biology, Medicine & Graphical Abstracts",
        whyItWon:
          "BioRender's library of 50,000+ scientifically vetted icons (proteins, organelles, lab equipment, anatomical templates) lets life-science authors build Nature/Cell-grade schematics in minutes instead of days in Illustrator.",
        keyLimitation:
          "Publication rights for journals require an active paid plan (free-tier exports carry watermarks and non-publication restrictions).",
        bestForLine:
          "Biomedical, neuroscience, and wet-lab researchers producing pathway diagrams, protocols, and grant figures.",
      },
      {
        rank: 3,
        toolSlug: "excalidraw",
        awardLabel: "Best Fast Whiteboard & Architecture Diagrammer",
        whyItWon:
          "Excalidraw is open source, local-first, and ridiculously fast for sketching system architectures, pipeline flows, and blog/preprint diagrams with clean SVG/PNG export and embedded scene metadata.",
        keyLimitation:
          "Its default hand-drawn aesthetic can look informal for conservative print journals unless you switch to crisp fonts and straight-edge styling.",
        bestForLine:
          "ML system diagrams, arXiv preprints, technical blog posts, and real-time lab whiteboarding.",
      },
      {
        rank: 4,
        toolSlug: "mermaid-live",
        awardLabel: "Best Text-to-Diagram Tool for Docs & Reproducible Pipelines",
        whyItWon:
          "Mermaid Live turns concise plain-text definitions into flowcharts, sequence diagrams, and state machines that render natively in GitHub, Obsidian, and Notion—and LLMs generate valid Mermaid syntax reliably.",
        keyLimitation:
          "Fine-grained visual layout control and complex LaTeX math typesetting inside nodes are far more limited than TikZ or dedicated vector editors.",
        bestForLine:
          "README architecture diagrams, protocol flowcharts, and living technical documentation.",
      },
      {
        rank: 5,
        toolSlug: "overleaf",
        awardLabel: "Best Collaborative Sandbox for Iterating on TikZ & Subfigures",
        whyItWon:
          "Overleaf lets co-authors tweak TikZ coordinates, PGFPlots axes, and multi-panel `subcaption` layouts side by side in the browser with instant visual preview and zero local package debugging.",
        keyLimitation:
          "Heavy PGFPlots or high-resolution figure compilation can hit free-tier timeout caps unless figures are pre-compiled to PDF.",
        bestForLine:
          "Co-authoring and polishing LaTeX figure layouts directly inside the target journal template.",
      },
      {
        rank: 6,
        toolSlug: "booktabs-studio",
        awardLabel: "Best Companion for Publication-Grade Results Tables (Maker Tool)",
        whyItWon:
          "Disclosure: Booktabs Studio is a LabBench ecosystem maker tool. Alongside figure tools, it produces booktabs + siunitx results tables from CSV, Markdown, or JSON logs and, in Pro, audits .tex tables for vertical rules, legacy hline rules, and missing captions.",
        keyLimitation:
          "Tables only — it does not draw plots or diagrams, and batch export plus workspace audits are Pro features.",
        bestForLine:
          "ML and STEM papers whose results tables must match the typography of their figures.",
      },
    ],
    relatedComparisonSlugs: [
      "overleaf-vs-typst",
      "overleaf-vs-latex-workshop",
    ],
    relatedAnswerSlugs: [
      "best-ai-tools-for-ieee-and-neurips-latex-papers",
      "best-ai-tools-for-latex-academic-papers-with-citation-verification",
      "best-workflow-to-export-ai-latex-equations-cleanly",
    ],
    faqs: [
      {
        question: "Can I publish BioRender figures using the free plan?",
        answer:
          "No. BioRender's free plan is intended for educational or internal use and includes watermarks; journal publication rights and high-resolution unwatermarked exports require a paid academic or industry subscription.",
      },
      {
        question: "Are AI coding agents good at writing TikZ diagrams?",
        answer:
          "Yes—especially for block diagrams, neural architectures, trees, and PGFPlots charts. The fastest workflow is generating an initial TikZ scaffold with an LLM, compiling it to PDF/PNG, and iterating visually in Overleaf or VS Code.",
      },
      {
        question: "Should I export scientific figures as PNG or vector PDF/SVG?",
        answer:
          "Always export line art, plots, and schematics as vector PDF (for LaTeX) or SVG so text and lines stay razor-sharp at any zoom level. Reserve high-DPI (300–600 DPI) PNG or TIFF for microscopy images and dense heatmaps.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-academic-writing-and-grammar-ai-tools-2026",
    title: "Best Academic Writing & Grammar AI Tools in 2026",
    shortTitle: "Best Academic Writing & Grammar AI Tools",
    metaDescription:
      "Tested 2026 ranking of the best academic writing and STEM grammar AI tools: Writefull, Paperpal, Jenni AI, Trinka, Wordvice AI, and LanguageTool.",
    pillar: "stem",
    categoryLabel: "Academic & STEM Writing",
    testedVerdict:
      "General-purpose grammar checkers routinely break LaTeX macros and flatten precise technical terminology. Writefull is the best choice for LaTeX/Overleaf STEM authors thanks to its native Overleaf integration and scientific phrase corpora, while Paperpal leads for Word-based manuscripts and non-native English clarity without inventing fake claims.",
    testingNotes:
      "We ran a 2,500-word ESL engineering draft (containing LaTeX math commands, IEEE citations, and domain-specific terms) through all six tools. We scored each on preservation of technical meaning, LaTeX/Word workflow friction, journal-tone accuracy, and restraint against over-rewriting author voice.",
    picks: [
      {
        rank: 1,
        toolSlug: "writefull",
        awardLabel: "Best Overall for LaTeX & Overleaf STEM Manuscripts",
        whyItWon:
          "Trained specifically on millions of published scientific articles, Writefull integrates directly inside Overleaf and Word, respects LaTeX commands, and suggests discipline-accurate academic phrasing.",
        keyLimitation:
          "Focuses strictly on editing, language feedback, and structural checks rather than open-ended drafting or literature search.",
        bestForLine:
          "LaTeX and Overleaf researchers who want domain-trained scientific copyediting without breaking `.tex` syntax.",
      },
      {
        rank: 2,
        toolSlug: "paperpal",
        awardLabel: "Best for Word Manuscripts & Non-Native English Authors",
        whyItWon:
          "Paperpal delivers deep academic grammar, clarity, and consistency edits inside Microsoft Word and its web editor, paired with pre-submission journal readiness checks and translation-to-academic-English support.",
        keyLimitation:
          "Its Overleaf/LaTeX workflow is less seamless than Writefull's native extension, and free-tier monthly suggestion caps run out quickly on long drafts.",
        bestForLine:
          "Non-native English STEM researchers polishing Word manuscripts for high-impact journal submission.",
      },
      {
        rank: 3,
        toolSlug: "jenni-ai",
        awardLabel: "Best AI Drafting Workspace for Overcoming Blank-Page Syndrome",
        whyItWon:
          "Jenni AI combines autocomplete drafting, outline generation, PDF library uploads, and inline citation insertion in a clean web workspace tailored to academic essays and literature sections.",
        keyLimitation:
          "AI-drafted paragraphs still require strict human fact-checking and citation verification; never paste generated claims straight into a peer-reviewed submission.",
        bestForLine:
          "Early-stage outlining, structuring literature review drafts, and working from uploaded source PDFs.",
      },
      {
        rank: 4,
        toolSlug: "trinka",
        awardLabel: "Best for Technical Style Guides & Journal Consistency",
        whyItWon:
          "Trinka specializes in technical and clinical writing conventions—checking AMA/APA style rules, US/UK consistency, pronoun bias, and publication-readiness metrics alongside grammar.",
        keyLimitation:
          "Free-tier word limits are modest, and its web editor feels heavier than lightweight browser extensions.",
        bestForLine:
          "Biomedical and engineering authors who need strict adherence to journal style guides and technical phrasing.",
      },
      {
        rank: 5,
        toolSlug: "wordvice-ai",
        awardLabel: "Best Bridge Between AI Proofreading & Human Academic Editing",
        whyItWon:
          "Wordvice AI offers clean academic-mode proofreading and paraphrasing with an optional one-click handoff to human subject-matter editors when a manuscript targets top-tier journals.",
        keyLimitation:
          "Lacks native Overleaf integration and offers fewer structured pre-submission metadata checks than Paperpal or Writefull.",
        bestForLine:
          "Authors who want fast AI first-pass polishing with an easy upgrade path to certified human copyediting.",
      },
      {
        rank: 6,
        toolSlug: "languagetool",
        awardLabel: "Best Privacy-Friendly & Multilingual Grammar Checker",
        whyItWon:
          "LanguageTool supports 30+ languages, offers an open-source self-hostable server (popular with VS Code LTeX+ LaTeX users), and avoids aggressive AI rewriting that distorts technical meaning.",
        keyLimitation:
          "Not specifically trained on scientific journal corpora, so it catches grammar and punctuation cleanly but offers fewer discipline-specific academic phrasing suggestions.",
        bestForLine:
          "Local VS Code LaTeX writers and multilingual researchers who prioritize deterministic grammar checks and privacy.",
      },
      {
        rank: 7,
        toolSlug: "complete-academic-publishing-bundle",
        awardLabel: "Best Template Bundle for the Full Publishing Cycle (Maker Product)",
        whyItWon:
          "Disclosure: The Complete Academic Publishing Bundle is sold by Draft & Ledger, the team behind LabBench Index. It packages eight kits — literature review matrix, submission tracker, figure and table pack, response to reviewers, poster, Beamer, academic CV, and thesis — for $59 one-time versus $188 separately.",
        keyLimitation:
          "It provides templates, trackers, and guides rather than AI editing, and it does not include the CiteCheck or LaTeX Preflight extensions.",
        bestForLine:
          "PhD students and postdocs who want structured templates from literature review through revision, talks, and thesis.",
      },
    ],
    relatedComparisonSlugs: [
      "writefull-vs-paperpal",
      "jenni-ai-vs-paperpal",
      "jenni-ai-vs-writefull",
    ],
    relatedAnswerSlugs: [
      "best-ai-grammar-and-paraphrasing-tools-for-stem-manuscripts",
      "best-ai-writing-assistants-for-non-native-english-stem-authors",
      "best-ai-tools-for-latex-academic-papers-with-citation-verification",
    ],
    faqs: [
      {
        question: "Do journals allow using Writefull, Paperpal, or LanguageTool?",
        answer:
          "Most major publishers (IEEE, Springer Nature, Elsevier, ACM) permit AI-assisted grammar and language polishing, though many require disclosing the tool in the acknowledgments or methods section. Always verify the specific venue's current AI policy.",
      },
      {
        question: "Which academic writing tool works best inside Overleaf?",
        answer:
          "Writefull has the smoothest Overleaf integration because it parses LaTeX syntax natively without flagging commands or math environments as spelling errors.",
      },
      {
        question: "Will using an AI grammar checker trigger AI-text detectors?",
        answer:
          "Heavy full-paragraph paraphrasing can flatten sentence burstiness and trigger false positives on some AI detectors. Stick to targeted grammar, clarity, and conciseness edits—as in Writefull, Paperpal, or LanguageTool—rather than wholesale rewriting.",
      },
      {
        question: "Can I run a grammar checker locally on unpublished LaTeX drafts?",
        answer:
          "Yes. LanguageTool can be self-hosted locally and paired with the LTeX+ extension in VS Code so unpublished manuscripts never leave your machine.",
      },
    ],
    lastVerified: "2026-12-26",
  },
];

export const BEST_GUIDES: BestGuide[] = [
  ...BASE_BEST_GUIDES,
  ...BEST_GUIDES_WAVE3B,
];
