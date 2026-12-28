import type { AnswerPage } from "@/types/directory";

export const ANSWERS_WAVE2: AnswerPage[] = [
  {
    slug: "best-ai-tools-for-ieee-and-neurips-latex-papers",
    question:
      "What Are the Best AI Tools for IEEE and NeurIPS LaTeX Papers?",
    metaDescription:
      "AI and LaTeX stack for IEEE, ACM, and NeurIPS submissions: Overleaf, Writefull, LaTeX Preflight, CiteCheck for BibTeX, and LaTeX Workshop.",
    pillar: "stem",
    topicTag: "LaTeX & Conferences",
    directAnswer:
      "For IEEE and NeurIPS LaTeX papers, combine Overleaf or VS Code LaTeX Workshop for venue template compilation, Writefull for LaTeX-safe prose editing, LaTeX Preflight for current-file reference and TODO checks, and CiteCheck for BibTeX to check `.bib` DOIs. Double-blind anonymity checks and CiteCheck retraction alerts are Pro features.",
    recommendations: [
      {
        toolSlug: "overleaf",
        role: "Collaborative Venue Template Compiler",
        whyItFits:
          "Ships official IEEEtran and NeurIPS `.sty` templates with real-time co-author editing, track changes, and Git sync for fast conference deadlines.",
        watchOut:
          "Free accounts hit compile timeouts on large supplementary appendices or TikZ-heavy ablation figures.",
      },
      {
        toolSlug: "writefull",
        role: "LaTeX-Aware Scientific Copy-Editor",
        whyItFits:
          "Runs inside Overleaf and ignores math environments, custom macros, and `\\cite{}` keys while tightening abstract clarity and IEEE-style phrasing.",
        watchOut:
          "Does not check whether your paper violates double-blind rules or cites retracted work.",
      },
      {
        toolSlug: "latex-preflight",
        role: "Maker / LabBench Ecosystem Tool — Double-Blind & Submission Leak Scanner",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. Free checks cover the current `.tex` file for cross-references, missing figures, and TODO/FIXME markers. Pro ($19) adds multi-file scanning, double-blind checks, venue presets, and report export.",
        watchOut:
          "There is no published CLI. Overleaf-only teams must download the source and open it in VS Code or another Open VSX editor.",
      },
      {
        toolSlug: "citecheck-bibtex",
        role: "Maker / LabBench Ecosystem Tool — `.bib` DOI & Hallucination Auditor",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. Free checks include offline `.bib` hygiene and Crossref verification for the first 30 entries of the current file. Pro ($15) adds unlimited Crossref checks, OpenAlex, retractions, and arXiv-to-published detection.",
        watchOut:
          "Workshop papers and technical reports without DOIs still require manual spot-checking.",
      },
      {
        toolSlug: "latex-workshop",
        role: "Local High-Speed VS Code LaTeX Environment",
        whyItFits:
          "Compiles large NeurIPS and IEEE manuscripts offline with zero cloud timeouts, full SyncTeX navigation, and seamless Git version control.",
        watchOut:
          "Requires maintaining a local TeX Live or MacTeX distribution with up-to-date publisher packages.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Lock the official venue class early",
        detail:
          "Start directly from the current year's IEEEtran or NeurIPS `.sty` template in Overleaf or LaTeX Workshop so column widths and page limits never surprise you.",
      },
      {
        step: "2. Edit prose without touching LaTeX syntax",
        detail:
          "Use Writefull instead of general chatbots for copy-editing so equations, cross-references, and macro arguments stay intact.",
      },
      {
        step: "3. Audit your `.bib` file against live scholarly APIs",
        detail:
          "Run CiteCheck for BibTeX before the abstract deadline to catch mismatched years, broken DOIs, and missing required fields. Free online checks cover the first 30 entries of the current file.",
      },
      {
        step: "4. Run a double-blind preflight on the final PDF",
        detail:
          "Use LaTeX Preflight Pro to flag author names, acknowledgments, repository links, and `pdfauthor` fields in the `.tex` source. The extension reports issues; it does not strip them or inspect a compiled PDF.",
      },
    ],
    faqs: [
      {
        question: "Does NeurIPS allow AI copy-editing tools on LaTeX manuscripts?",
        answer:
          "NeurIPS permits using AI tools for grammar, spelling, and light copy-editing, provided authors take full responsibility for factual accuracy, citations, and novelty.",
      },
      {
        question: "How do I prevent accidental double-blind leaks in a LaTeX PDF?",
        answer:
          "Use LaTeX Preflight Pro to check `pdfauthor` fields, acknowledgments, GitHub links, and self-identifying phrasing before uploading to OpenReview. Free Preflight does not run the double-blind audit.",
      },
      {
        question: "Should I compile my NeurIPS paper in Overleaf or locally?",
        answer:
          "Use Overleaf during collaborative drafting, then mirror to local LaTeX Workshop near the deadline so cloud compile queues and timeouts never block your submission.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "best-free-bibtex-retraction-and-doi-audit-tools",
    question:
      "What Are the Best Free BibTeX Retraction and DOI Audit Tools?",
    metaDescription:
      "Compare free tools that audit `.bib` files for retracted papers, 404 DOIs, and AI-hallucinated citations: CiteGuard, CiteCheck for BibTeX, Zotero, Scite, and JabRef.",
    pillar: "stem",
    topicTag: "Citation Auditing",
    directAnswer:
      "Useful free BibTeX DOI audit options include CiteGuard for browser-local Crossref and OpenAlex checks, CiteCheck for BibTeX for local VS Code hygiene plus Crossref checks on the first 30 entries of the current file, and Zotero for Retraction Watch alerts. CiteCheck retraction alerts are Pro. Pair them with Scite for citation context and JabRef for desktop bibliography cleanup.",
    recommendations: [
      {
        toolSlug: "citeguard",
        role: "Maker / LabBench Ecosystem Tool — Browser-Local Retraction & DOI Auditor",
        whyItFits:
          "Maker / LabBench ecosystem tool (Free single-paper audit and web micro-tool / $15 lifetime or $29/yr Pro) that flags retracted DOIs, 404 links, and metadata mismatches directly on Overleaf, arXiv, and Google Scholar.",
        watchOut:
          "Unlimited bulk `.bib` project audits require upgrading from the free single-paper tier to Pro.",
      },
      {
        toolSlug: "citecheck-bibtex",
        role: "Operator product — VS Code `.bib` checker",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. Free Open VSX extension with offline `.bib` hygiene checks and Crossref verification for the first 30 entries of the current file. Pro is $15 one-time.",
        watchOut:
          "Retraction alerts, OpenAlex corroboration, workspace scans, and safe fix require Pro. There is no published CLI or CI mode.",
      },
      {
        toolSlug: "zotero",
        role: "Free Reference Manager with Retraction Watch Integration",
        whyItFits:
          "Automatically checks every DOI in your local library against the Retraction Watch database and highlights retracted items before you export to BibTeX.",
        watchOut:
          "Only catches retractions for papers stored inside your Zotero library, not ad-hoc `.bib` entries pasted directly into Overleaf.",
      },
      {
        toolSlug: "scite",
        role: "Smart Citation Context & Reference Check",
        whyItFits:
          "Verifies whether cited studies have been retracted, issued expressions of concern, or contradicted by newer experimental replications.",
        watchOut:
          "Full manuscript Reference Check uploads require a paid plan after the initial free trial.",
      },
      {
        toolSlug: "jabref",
        role: "Open-Source Desktop `.bib` Integrity Manager",
        whyItFits:
          "Fetches canonical Crossref and DOI metadata locally, detects duplicate keys, and enforces clean BibTeX/BibLaTeX schemas at zero cost.",
        watchOut:
          "Lacks native Retraction Watch banners without pairing it with CiteGuard or Zotero.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Audit every DOI against live Crossref and OpenAlex records",
        detail:
          "Run your `.bib` file through CiteGuard or CiteCheck for BibTeX to confirm each DOI resolves to the title and year you cited. CiteCheck free online checks cover the first 30 entries of the current file.",
      },
      {
        step: "2. Check for retractions and editorial notices",
        detail:
          "Sync your references with Zotero's Retraction Watch integration or CiteGuard's retraction scanner before submitting to peer review.",
      },
      {
        step: "3. Inspect entries that lack a DOI",
        detail:
          "Manually verify conference workshop papers, books, and arXiv preprints since LLM hallucinations frequently omit the `doi` field.",
      },
      {
        step: "4. Re-audit after every major revision",
        detail:
          "Co-authors often paste unverified Google Scholar BibTeX during rebuttal rounds, so run a final pass right before camera-ready export.",
      },
    ],
    faqs: [
      {
        question: "Can free tools catch AI-hallucinated BibTeX entries?",
        answer:
          "Yes. CiteGuard checks Crossref and OpenAlex. CiteCheck for BibTeX free checks Crossref for the first 30 entries of the current file; Pro adds OpenAlex. Neither published CiteCheck package queries Semantic Scholar.",
      },
      {
        question: "Why is checking only for valid DOI syntax not enough?",
        answer:
          "LLMs frequently attach a real DOI from an unrelated paper to a fabricated title, so you must verify that the resolved Crossref metadata matches your entry's title and authors.",
      },
      {
        question: "Does Zotero automatically warn about retracted papers in BibTeX?",
        answer:
          "Zotero flags retracted papers inside its desktop interface via Retraction Watch. For manually edited `.bib` entries, use CiteGuard or CiteCheck for BibTeX Pro; free CiteCheck does not check retractions.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "zotero-vs-paperpile-vs-mendeley-for-phd-thesis-writing",
    question:
      "Zotero vs Paperpile vs Mendeley: Which Is Best for PhD Thesis Writing?",
    metaDescription:
      "Head-to-head guide to Zotero, Paperpile, and Mendeley for multi-chapter PhD theses across LaTeX, Word, and Google Docs, plus BibTeX audit tips.",
    pillar: "stem",
    topicTag: "Reference Managers",
    directAnswer:
      "For most PhD theses, Zotero is the best overall choice thanks to open-source longevity, Better BibTeX auto-export, Retraction Watch alerts, and local PDF control. Choose Paperpile if your committee collaborates primarily in Google Docs, and consider Mendeley only if your lab already mandates Elsevier workflows.",
    recommendations: [
      {
        toolSlug: "zotero",
        role: "Best Overall for LaTeX & Word PhD Theses",
        whyItFits:
          "Free, open-source, and extensible with Better BibTeX for deterministic citation keys, live `.bib` syncing to Overleaf or VS Code, and built-in Retraction Watch checks.",
        watchOut:
          "Free cloud PDF sync caps at 300 MB unless you pay for Zotero Storage or configure WebDAV.",
      },
      {
        toolSlug: "paperpile",
        role: "Best for Google Docs & Chrome-First Committees",
        whyItFits:
          "Delivers the smoothest Google Docs citation plugin, automatic Google Drive PDF organization, and clean BibTeX export for hybrid LaTeX chapters.",
        watchOut:
          "Requires an ongoing paid subscription ($2.99+/mo academic) and ties your primary workflow to Google Drive.",
      },
      {
        toolSlug: "mendeley",
        role: "Legacy Elsevier Ecosystem Reference Manager",
        whyItFits:
          "Offers 2 GB of free cloud storage, straightforward Word citation insertion, and tight integration with ScienceDirect and Scopus.",
        watchOut:
          "Slower `.bib` customization than Zotero Better BibTeX and past desktop migrations disrupted many long-term libraries.",
      },
      {
        toolSlug: "citeguard",
        role: "Maker / LabBench Ecosystem Tool — Pre-Defense BibTeX Auditor",
        whyItFits:
          "Maker / LabBench ecosystem tool (Free single-paper audit / $15 lifetime or $29/yr Pro) that audits your compiled thesis `.bib` file for retractions, broken DOIs, and outdated arXiv preprints before committee submission.",
        watchOut:
          "Complements rather than replaces a full PDF library manager like Zotero or Paperpile.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Match your thesis editor first",
        detail:
          "Pick Zotero with Better BibTeX for LaTeX or Obsidian theses, and Paperpile if your advisor insists on commenting in Google Docs.",
      },
      {
        step: "2. Plan for 4 to 6 years of data portability",
        detail:
          "Ensure you can export full PDFs, annotations, and standard BibTeX/CSL-JSON without vendor lock-in after you graduate.",
      },
      {
        step: "3. Standardize citation keys on day one",
        detail:
          "Configure a deterministic key format such as `authorYearTitle` so chapters drafted years apart never collide on duplicate keys.",
      },
      {
        step: "4. Run a thesis-wide citation audit before defense",
        detail:
          "Use CiteGuard or Zotero Retraction Watch to catch papers retracted during your PhD and upgrade old arXiv preprints to published journal entries.",
      },
    ],
    faqs: [
      {
        question: "Can I migrate my PhD library from Mendeley to Zotero without losing citations?",
        answer:
          "Yes. Zotero includes a built-in Mendeley importer that pulls collections, metadata, and PDFs, though you should re-link Word field codes or regenerate your `.bib` file afterward.",
      },
      {
        question: "Does Paperpile work well for LaTeX theses in Overleaf?",
        answer:
          "Paperpile exports clean `.bib` files and syncs with Overleaf via GitHub or BibTeX links, though Zotero with Better BibTeX gives deeper control over custom key patterns and BibLaTeX fields.",
      },
      {
        question: "How many references can Zotero handle in a single PhD thesis?",
        answer:
          "Zotero comfortably handles libraries of 5,000 to 20,000+ items locally; for Word theses over 300 citations, disable automatic citation updates until your final formatting pass.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "how-to-convert-chatgpt-and-claude-math-to-word-and-latex",
    question:
      "How Do You Convert ChatGPT and Claude Math to Word (.docx) and LaTeX?",
    metaDescription:
      "Stop pasting broken LaTeX equations from ChatGPT, Claude, or Perplexity: compare TeXClip, Pandoc, Mathpix, and Obsidian for clean Word OMML and `.tex` export.",
    pillar: "stem",
    topicTag: "Math & Format Conversion",
    directAnswer:
      "To convert ChatGPT and Claude math cleanly into Word equations or Overleaf LaTeX, use TeXClip for one-click browser-local `.docx` (OMML) and `.tex` export without broken `\\(` delimiters. For scripted batch pipelines, pair Pandoc with Markdown cleanup, or use Mathpix when converting screenshot equations from PDFs.",
    recommendations: [
      {
        toolSlug: "texclip",
        role: "Maker / LabBench Ecosystem Tool — Direct AI Chat to Word & LaTeX Exporter",
        whyItFits:
          "Maker / LabBench ecosystem tool (Free single-message copy and web cleaner / $15 lifetime Pro) that converts ChatGPT, Claude, and Perplexity threads locally into native Word `.docx` equations, `booktabs` `.tex`, and clean Obsidian Markdown.",
        watchOut:
          "Full-thread one-click export requires the $15 lifetime Pro license key; single-message copy is free.",
      },
      {
        toolSlug: "pandoc",
        role: "Open-Source Command-Line Document Converter",
        whyItFits:
          "Converts normalized Markdown with `$ ... $` and `$$ ... $$` math into native Word `.docx` OMML equations, LaTeX, and HTML in reproducible CLI scripts.",
        watchOut:
          "Fails on ChatGPT's default `\\( ... \\)` and `\\[ ... \\]` delimiters unless you normalize them first.",
      },
      {
        toolSlug: "mathpix",
        role: "OCR & Snip Converter for Rendered Equations",
        whyItFits:
          "Captures screenshots of rendered equations, handwritten derivations, or PDF tables and exports clean LaTeX and Word-compatible MathML/OMML.",
        watchOut:
          "Monthly snip limits apply on free accounts, making it overkill for text already sitting in an AI chat.",
      },
      {
        toolSlug: "obsidian",
        role: "Local Markdown + MathJax Staging Workspace",
        whyItFits:
          "Renders LaTeX equations live as you edit AI-assisted derivations before exporting to Pandoc or Overleaf.",
        watchOut:
          "Requires `$` and `$$` delimiters rather than raw `\\(` and `\\[` chat output.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Normalize AI chat math delimiters first",
        detail:
          "Convert `\\( ... \\)` and `\\[ ... \\]` blocks into standard `$ ... $` and `$$ ... $$` syntax before passing text to Word, Obsidian, or Pandoc.",
      },
      {
        step: "2. Export to native Word OMML, not screenshots",
        detail:
          "Use TeXClip or Pandoc so co-authors can edit every equation directly inside Microsoft Word's native equation editor.",
      },
      {
        step: "3. Preserve Markdown tables as `booktabs` or Word tables",
        detail:
          "Avoid plain copy-paste on pipe tables; use a structured exporter that maps headers and alignment into real `.docx` or `\\begin{tabular}` tables.",
      },
      {
        step: "4. Strip stray web-citation markers before publishing",
        detail:
          "Remove Perplexity `[1][2]` markers and verify every derivation step mathematically before pasting into a manuscript.",
      },
    ],
    faqs: [
      {
        question: "Why does pasting ChatGPT equations directly into Microsoft Word break formatting?",
        answer:
          "ChatGPT renders math in HTML via KaTeX while copying raw `\\( ... \\)` LaTeX text to the clipboard, which Word treats as literal characters instead of native OMML equations.",
      },
      {
        question: "Can Pandoc convert Claude math output to `.docx`?",
        answer:
          "Yes, as long as you convert `\\(` and `\\[` delimiters to `$` and `$$` first, then run `pandoc input.md -o output.docx` to generate editable Word equations.",
      },
      {
        question: "Does TeXClip upload my ChatGPT or Claude conversations to a cloud server?",
        answer:
          "No. TeXClip runs browser-locally as a Manifest V3 extension and local web cleaner, so unpublished derivations stay on your machine.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-local-offline-ai-tools-for-sensitive-lab-data",
    question:
      "What Are the Best Local and Offline AI Tools for Sensitive Lab Data?",
    metaDescription:
      "Privacy-first local tools for unpublished manuscripts, clinical datasets, and IP-sensitive STEM labs: Obsidian, Zotero, MinerU, Marker PDF, and LaTeX Preflight.",
    pillar: "stem",
    topicTag: "Local & Privacy-First STEM",
    directAnswer:
      "For sensitive lab data, clinical protocols, or unpublished IP that cannot leave institutional hardware, build a local stack around Obsidian for encrypted Markdown notes, Zotero for offline reference storage, MinerU or Marker PDF for local GPU PDF-to-Markdown parsing, and browser-local utilities like CiteGuard and LaTeX Preflight.",
    recommendations: [
      {
        toolSlug: "mineru",
        role: "Open-Source Local PDF-to-Markdown & LaTeX Extractor",
        whyItFits:
          "Runs entirely on your own workstation or lab GPU to extract formulas, tables, and reading order from sensitive PDFs with zero cloud uploads.",
        watchOut:
          "Requires local Python/CUDA setup and 8 GB+ VRAM for fast batch processing of large PDF corpora.",
      },
      {
        toolSlug: "marker-pdf",
        role: "High-Throughput Local Scientific PDF Parser",
        whyItFits:
          "Converts multi-column technical PDFs to clean Markdown and LaTeX locally with strong equation fidelity and Apache/GPL open-source licensing.",
        watchOut:
          "Heavy model weights need a modern GPU or Apple Silicon machine to avoid slow CPU-only runs.",
      },
      {
        toolSlug: "obsidian",
        role: "Offline-First Lab Notebook & Knowledge Graph",
        whyItFits:
          "Stores every lab note, equation, and protocol as plain local Markdown files with zero mandatory cloud sync and optional end-to-end encryption.",
        watchOut:
          "Third-party community plugins must be audited before installation in strict IRB or HIPAA environments.",
      },
      {
        toolSlug: "zotero",
        role: "Local-Only Reference & PDF Vault",
        whyItFits:
          "Operates 100% offline with Zotero Sync disabled, keeping proprietary PDFs, annotations, and `.bib` files strictly on institutional storage.",
        watchOut:
          "Disabling online metadata lookups means you must import RIS/BibTeX records manually when air-gapped.",
      },
      {
        toolSlug: "latex-preflight",
        role: "Maker / LabBench Ecosystem Tool — Offline Submission & Leak Scanner",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. Free checks inspect the current `.tex` file locally for broken references, missing figures, and TODO/FIXME markers. Pro adds multi-file and double-blind source checks.",
        watchOut:
          "Audits LaTeX and PDF hygiene only; pair with local LLM runners if you also need offline prose drafting.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Enforce a zero-cloud data boundary",
        detail:
          "Verify whether each tool processes files locally on disk or browser-locally before opening unpublished manuscripts or human-subjects data.",
      },
      {
        step: "2. Run PDF extraction on institutional GPUs",
        detail:
          "Use self-hosted MinerU or Marker PDF instead of cloud OCR APIs when converting confidential clinical reports or patent filings.",
      },
      {
        step: "3. Keep notes and references in open local formats",
        detail:
          "Store research notes in plain Markdown (Obsidian) and bibliographies in local `.bib` files (Zotero) to simplify institutional audits.",
      },
      {
        step: "4. Audit compiled artifacts before external sharing",
        detail:
          "Run LaTeX Preflight Pro locally to flag author names, repository URLs, and `pdfauthor` fields in `.tex` source before sending a preprint. The extension reports issues; it does not strip them.",
      },
    ],
    faqs: [
      {
        question: "Can I use MinerU and Marker PDF completely air-gapped?",
        answer:
          "Yes. Once you download the model weights to your institutional workstation or cluster, both MinerU and Marker PDF run offline with no external API calls.",
      },
      {
        question: "Is Obsidian safe for IRB-restricted or proprietary lab notes?",
        answer:
          "Obsidian stores files locally as plain text on your encrypted drive, so with cloud sync disabled and unvetted plugins turned off, it satisfies most institutional data policies.",
      },
      {
        question: "How do browser-local tools differ from cloud SaaS tools?",
        answer:
          "Browser-local tools process your text inside your local browser memory without uploading manuscript bodies to a backend database, though DOI lookups still query public scholarly APIs.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "how-to-upgrade-arxiv-preprint-citations-to-published-journal-bibtex",
    question:
      "How Do You Upgrade arXiv Preprint Citations to Published Journal BibTeX?",
    metaDescription:
      "Find outdated arXiv preprint citations and published journal or conference versions using CiteGuard, CiteCheck for BibTeX Pro, Zotero, and OpenAlex.",
    pillar: "stem",
    topicTag: "BibTeX & Preprints",
    directAnswer:
      "To find published versions of arXiv preprint citations, scan your `.bib` file with CiteGuard or CiteCheck for BibTeX Pro. CiteCheck Pro can detect that an arXiv preprint has a published version. Preserve original citation keys when replacing metadata so existing `\\cite{}` commands never break.",
    recommendations: [
      {
        toolSlug: "citeguard",
        role: "Maker / LabBench Ecosystem Tool — Automated arXiv-to-Journal BibTeX Upgrader",
        whyItFits:
          "Maker / LabBench ecosystem tool (Free single-paper audit / $15 lifetime or $29/yr Pro) that queries Crossref and OpenAlex to detect published versions of arXiv preprints and output clean journal BibTeX.",
        watchOut:
          "Batch upgrading an entire `.bib` file in Overleaf requires the Pro license key.",
      },
      {
        toolSlug: "citecheck-bibtex",
        role: "Maker / LabBench Ecosystem Tool — Local `.bib` Preprint & DOI Verifier",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. CiteCheck for BibTeX Pro can flag arXiv preprints that have a published version. Free online checks are Crossref-only and limited to the first 30 entries of the current file.",
        watchOut:
          "Verify whether a newly published conference proceedings paper changed its title slightly from the original arXiv draft.",
      },
      {
        toolSlug: "openalex",
        role: "Open Bibliographic Graph for Version Linking",
        whyItFits:
          "Indexes over 250M works with free API access that links arXiv preprint records to their peer-reviewed journal DOIs, volumes, and page numbers.",
        watchOut:
          "Requires scripting or a companion tool like CiteGuard if you want direct `.bib` file rewriting.",
      },
      {
        toolSlug: "zotero",
        role: "Reference Library Metadata Updater",
        whyItFits:
          "Lets you store canonical DOIs and re-export updated Better BibTeX files across every manuscript linked to your Zotero collection.",
        watchOut:
          "Does not automatically upgrade existing arXiv entries in bulk without an add-on or manual DOI refresh.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Isolate all `@misc` and `arXiv` entries in your `.bib`",
        detail:
          "Filter your bibliography for `eprint`, `arxiv`, or `arXiv preprint` strings so you know exactly how many citations need checking.",
      },
      {
        step: "2. Query Crossref and OpenAlex for peer-reviewed matches",
        detail:
          "Use CiteGuard or CiteCheck for BibTeX Pro to match a preprint's title and arXiv ID to a published journal or proceedings DOI.",
      },
      {
        step: "3. Preserve original citation keys during replacement",
        detail:
          "Keep the exact `@article{oldKey,` identifier when updating fields so every `\\cite{oldKey}` across your `.tex` chapters compiles cleanly.",
      },
      {
        step: "4. Verify author list and claim consistency",
        detail:
          "Confirm the published journal version did not drop an ablation or alter a theorem you relied on from the earlier arXiv v1.",
      },
    ],
    faqs: [
      {
        question: "Why do reviewers penalize citing arXiv preprints instead of published versions?",
        answer:
          "Citing an outdated preprint makes your literature review look stale and omits peer-reviewed corrections, final page numbers, and canonical publisher DOIs required by IEEE, ACM, and Nature.",
      },
      {
        question: "Will upgrading an arXiv entry break my `\\cite{}` keys in Overleaf?",
        answer:
          "Not if you keep the existing BibTeX key string unchanged and only replace the entry type (`@article` or `@inproceedings`) and metadata fields.",
      },
      {
        question: "What if an arXiv paper was never published in a journal?",
        answer:
          "Keep it as a clean preprint entry with the full arXiv ID, version year, and `doi` (`10.48550/arXiv.xxxx.xxxxx`) so readers can resolve it reliably.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "best-ai-tools-for-systematic-reviews-and-meta-analyses",
    question:
      "What Are the Best AI Tools for Systematic Reviews and Meta-Analyses?",
    metaDescription:
      "Verified AI workflow for PRISMA-compliant systematic reviews and meta-analyses: Elicit, Undermind, Consensus, Scite, and Litmaps.",
    pillar: "stem",
    topicTag: "Systematic Reviews",
    directAnswer:
      "For PRISMA-compliant systematic reviews and meta-analyses, pair Undermind for exhaustive multi-round paper discovery, Elicit for structured screening and tabular data extraction, Litmaps for forward and backward citation chasing, and Scite to verify whether included studies face retractions or failed replications. Always log deterministic queries alongside AI discovery.",
    recommendations: [
      {
        toolSlug: "elicit",
        role: "Structured Screening & Data Extraction Matrix",
        whyItFits:
          "Extracts sample sizes, interventions, p-values, and outcomes into auditable columns with inline quotes linked directly to source PDFs.",
        watchOut:
          "AI extraction columns must still be dual-verified by human reviewers to satisfy PRISMA and Cochrane standards.",
      },
      {
        toolSlug: "undermind",
        role: "Exhaustive Deep-Recall Literature Discovery",
        whyItFits:
          "Runs iterative citation-graph and semantic search loops to uncover niche empirical studies that narrow Boolean PubMed queries often miss.",
        watchOut:
          "Deep reports take several minutes per query and have strict monthly report quotas on lower tiers.",
      },
      {
        toolSlug: "consensus",
        role: "Rapid Evidence Synthesis & Consensus Meter",
        whyItFits:
          "Quickly gauges directional agreement across peer-reviewed empirical studies during initial protocol scoping and PICO refinement.",
        watchOut:
          "Not a replacement for full database exports (PubMed, Embase, Scopus) required in a formal PRISMA flow diagram.",
      },
      {
        toolSlug: "scite",
        role: "Citation Reliability & Retraction Screening",
        whyItFits:
          "Highlights contradicting replications and retracted trials among your candidate studies before you pool effect sizes.",
        watchOut:
          "Best used as a quality-appraisal layer after you export your candidate list.",
      },
      {
        toolSlug: "litmaps",
        role: "Automated Snowballing & Citation Chasing",
        whyItFits:
          "Automates forward and backward citation tracking from your seed papers and sends alerts when new eligible trials publish.",
        watchOut:
          "Free tier limits map size and automated monitoring alerts.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Anchor recall with reproducible database queries",
        detail:
          "Run standard Boolean searches in PubMed, Scopus, or OpenAlex first, then supplement with Undermind and Litmaps snowballing.",
      },
      {
        step: "2. Use AI extraction with mandatory quote provenance",
        detail:
          "Configure Elicit tables to show exact PDF excerpts next to every extracted variable so two human reviewers can audit disagreements.",
      },
      {
        step: "3. Screen included studies for retractions and contradictions",
        detail:
          "Pass your final included set through Scite and Retraction Watch so tainted trials never distort your pooled meta-analysis.",
      },
      {
        step: "4. Document AI usage transparently in your PRISMA methods",
        detail:
          "Record exact tool names, versions, dates, and human verification steps in your methods section and protocol registration.",
      },
    ],
    faqs: [
      {
        question: "Can AI tools replace human dual screening in a PRISMA systematic review?",
        answer:
          "No. Major biomedical journals and Cochrane guidelines still require human verification, though AI tools like Elicit can accelerate first-pass triage and structured extraction.",
      },
      {
        question: "How is Undermind different from Consensus for systematic reviews?",
        answer:
          "Consensus excels at fast directional evidence summaries, whereas Undermind spends several minutes running iterative citation-graph searches aimed at maximizing recall.",
      },
      {
        question: "Should I include AI-discovered papers in my PRISMA flow diagram?",
        answer:
          "Yes. Report them under 'Identification of studies via other methods' (such as citation searching or semantic discovery) alongside your primary database counts.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "how-to-fix-broken-capitalization-and-duplicate-keys-in-bibtex",
    question:
      "How Do You Fix Broken Capitalization and Duplicate Keys in BibTeX?",
    metaDescription:
      "Fix BibTeX lowercased acronyms (IEEE, DNA, LLM) and duplicate citation keys using CiteGuard, JabRef, Zotero Better BibTeX, and CiteCheck for BibTeX.",
    pillar: "stem",
    topicTag: "BibTeX Hygiene",
    directAnswer:
      "BibTeX styles like `plain` and `IEEEtran` automatically lowercase title words unless protected in curly braces (`{DNA}`, `{LLM}`, `{IEEE}`). Use CiteGuard for acronym-safe cleanup, JabRef for desktop deduplication, or Zotero Better BibTeX, then run CiteCheck for BibTeX to flag duplicate keys.",
    recommendations: [
      {
        toolSlug: "citeguard",
        role: "Maker / LabBench Ecosystem Tool — Acronym-Safe BibTeX Cleaner",
        whyItFits:
          "Maker / LabBench ecosystem tool (Free single-paper cleanup / $15 lifetime or $29/yr Pro) that automatically wraps STEM acronyms and proper nouns in braces while flagging duplicate or mismatched entries.",
        watchOut:
          "Bulk cleanup of multi-hundred-entry Overleaf `.bib` files requires the Pro license.",
      },
      {
        toolSlug: "jabref",
        role: "Open-Source BibTeX Deduplicator & Formatter",
        whyItFits:
          "Provides built-in duplicate detection with side-by-side merge UI, customizable save actions for title-case protection, and automatic key regeneration.",
        watchOut:
          "Aggressive save actions can over-brace entire titles (`{{Title}}`), which breaks publisher sentence-case styles.",
      },
      {
        toolSlug: "zotero",
        role: "Source-of-Truth Library with Better BibTeX Keys",
        whyItFits:
          "Eliminates duplicate keys at the source by pinning deterministic Better BibTeX citation keys and exporting clean UTF-8/LaTeX-escaped `.bib` files.",
        watchOut:
          "Requires storing titles in sentence case inside Zotero so CSL and BibTeX styles capitalize acronyms properly.",
      },
      {
        toolSlug: "citecheck-bibtex",
        role: "Maker / LabBench Ecosystem Tool — Duplicate & Syntax Linter for VS Code",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. Free offline hygiene checks flag duplicate citekeys, duplicate DOIs, near-duplicate titles, missing required fields, and unbalanced braces.",
        watchOut:
          "Focused on local VS Code-compatible editors. There is no published CLI, and it does not rewrite acronym capitalization.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Protect only acronyms and proper nouns, never whole titles",
        detail:
          "Wrap `{Transformer}`, `{CRISPR}`, or `{IEEE}` individually instead of double-bracing the full title so journal styles can still enforce sentence case.",
      },
      {
        step: "2. Deduplicate by DOI and normalized title before merging",
        detail:
          "Use JabRef or Zotero duplicate detection to merge entries that share a DOI under two different co-author citation keys.",
      },
      {
        step: "3. Update `\\cite{}` references after removing duplicate keys",
        detail:
          "Search your `.tex` tree for every retired key and verify zero undefined citation warnings in your `bibtex` or `biber` log.",
      },
      {
        step: "4. Lint `.bib` syntax before every submission",
        detail:
          "Run CiteCheck for BibTeX or CiteGuard to catch duplicate keys, missing fields, and unbalanced braces. CiteCheck's published hygiene checks do not advertise unescaped `%` or `&` repair.",
      },
    ],
    faqs: [
      {
        question: "Why does BibTeX turn 'BERT' or 'DNA' into 'bert' or 'dna' in my references?",
        answer:
          "Most BibTeX `.bst` styles convert every non-initial word in the `title` field to lowercase unless those specific letters or words are wrapped in `{}` braces.",
      },
      {
        question: "Should I wrap the entire BibTeX title in double curly braces `{{...}}`?",
        answer:
          "No. Double-bracing the whole title disables sentence-case formatting required by IEEE, APA, and Nature styles; brace only acronyms, chemical formulas, and proper nouns.",
      },
      {
        question: "How do duplicate BibTeX keys happen in multi-author Overleaf projects?",
        answer:
          "Co-authors often export Google Scholar BibTeX separately, producing identical default keys like `smith2024deep` for two different papers, which causes BibTeX to silently drop one entry.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "best-pdf-to-markdown-and-latex-parsers-for-multi-column-papers",
    question:
      "What Are the Best PDF-to-Markdown and LaTeX Parsers for Multi-Column Papers?",
    metaDescription:
      "Compare MinerU, Marker PDF, Mathpix, and Pandoc for extracting multi-column STEM PDFs, complex equations, and tables into clean Markdown and LaTeX.",
    pillar: "stem",
    topicTag: "PDF & Math Extraction",
    directAnswer:
      "For multi-column STEM papers with dense equations and tables, MinerU and Marker PDF are the best open-source local parsers for preserving reading order, formulas, and Markdown/LaTeX structure at scale. Choose Mathpix for highest-accuracy hosted OCR on degraded scans or handwritten equations, and Pandoc for downstream format conversion.",
    recommendations: [
      {
        toolSlug: "mineru",
        role: "Best Open-Source Layout & Formula Parser",
        whyItFits:
          "Combines layout detection, multi-column reading-order recovery, and formula recognition to turn two-column IEEE/arXiv PDFs into clean Markdown and LaTeX locally.",
        watchOut:
          "Requires Python environment setup and a CUDA or Apple Silicon GPU for fast throughput.",
      },
      {
        toolSlug: "marker-pdf",
        role: "Fast Local Batch PDF-to-Markdown Engine",
        whyItFits:
          "Excels at high-speed batch conversion of scientific PDFs into RAG-ready Markdown with inline LaTeX equations, figure captions, and clean table reconstruction.",
        watchOut:
          "Very dense nested multi-row tables occasionally need manual verification before publication.",
      },
      {
        toolSlug: "mathpix",
        role: "Gold-Standard Hosted Math & Scan OCR",
        whyItFits:
          "Delivers top-tier accuracy on low-DPI legacy scans, chemical structures, and complex multi-line equations with direct LaTeX, Markdown, and `.docx` export.",
        watchOut:
          "Per-page API pricing and cloud upload requirements can be prohibitive for sensitive or huge PDF corpora.",
      },
      {
        toolSlug: "pandoc",
        role: "Downstream Markdown-to-LaTeX & Word Pipeline",
        whyItFits:
          "Converts extracted Markdown from MinerU or Marker PDF into compiled `.tex`, `.docx`, or EPUB with custom Lua filters and citation styles.",
        watchOut:
          "Does not perform PDF layout parsing or OCR itself; use it after extraction.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Test reading order on a two-column benchmark page",
        detail:
          "Run a sample IEEE or Nature PDF with spanning figures and footnotes to verify columns are not interleaved mid-sentence.",
      },
      {
        step: "2. Audit inline vs display math delimiters",
        detail:
          "Confirm the parser outputs valid LaTeX symbols (`\\alpha`, `\\sum`, matrices) without dropping subscripts or superscripts.",
      },
      {
        step: "3. Check table structure separately from prose",
        detail:
          "Inspect multi-column headers and numeric decimals in extracted Markdown or HTML tables before feeding them into LLM synthesis.",
      },
      {
        step: "4. Match deployment to privacy and volume",
        detail:
          "Self-host MinerU or Marker PDF for bulk RAG corpora and sensitive PDFs; use Mathpix selectively for hard scanned pages.",
      },
    ],
    faqs: [
      {
        question: "Why do standard Python PDF libraries fail on multi-column academic papers?",
        answer:
          "Text-layer extractors like pypdf read horizontal lines across both columns, scrambling sentences, dropping math font glyphs, and mangling floating figure captions.",
      },
      {
        question: "Which is better for RAG pipelines: MinerU or Marker PDF?",
        answer:
          "Both perform well; Marker PDF is often faster to deploy for large Markdown corpora, while MinerU frequently preserves complex multi-column tables and dense math blocks more cleanly.",
      },
      {
        question: "Can these parsers convert an old scanned 1980s journal PDF into LaTeX?",
        answer:
          "Yes, all three support OCR, though Mathpix generally achieves the fewest symbol errors on noisy, skewed, or low-resolution archival scans.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-ai-writing-assistants-for-non-native-english-stem-authors",
    question:
      "What Are the Best AI Writing Assistants for Non-Native English STEM Authors?",
    metaDescription:
      "Compare Writefull, Paperpal, Trinka, DeepL Write, and LanguageTool for non-native English STEM researchers editing LaTeX and Word manuscripts safely.",
    pillar: "stem",
    topicTag: "Academic Writing",
    directAnswer:
      "For non-native English STEM authors, Writefull is the top choice for Overleaf and LaTeX manuscripts, while Paperpal and Trinka excel for Word-based biomedical and engineering papers with journal-readiness checks. Pair them with DeepL Write for natural phrasing alternatives or LanguageTool for privacy-friendly self-hosted grammar checking.",
    recommendations: [
      {
        toolSlug: "writefull",
        role: "Best for LaTeX & Overleaf STEM Manuscripts",
        whyItFits:
          "Trained specifically on published scientific literature, offering Overleaf integration, sentence palettes, and LaTeX-safe edits that preserve equations and macros.",
        watchOut:
          "Focused on scientific phrasing rather than deep structural reorganization.",
      },
      {
        toolSlug: "paperpal",
        role: "Best for Word Manuscripts & Journal Readiness",
        whyItFits:
          "Provides academic-grade grammar correction, consistency checks (UK vs US spelling, abbreviations), and pre-submission manuscript checks directly inside Microsoft Word.",
        watchOut:
          "Free tier caps daily suggestions; full unlimited editing requires a paid subscription.",
      },
      {
        toolSlug: "trinka",
        role: "Best for Technical & Biomedical Terminology",
        whyItFits:
          "Catches subject-specific style conventions, formal tone slips, and publication-readiness issues across life sciences, medicine, and engineering.",
        watchOut:
          "Cloud-only editing may require institutional approval for sensitive clinical manuscripts.",
      },
      {
        toolSlug: "deepl-write",
        role: "Best for Natural Idiomatic Phrasing & Bilingual Drafting",
        whyItFits:
          "Produces concise, natural English rewrites without the bloated 'AI-sounding' vocabulary common to general chatbots.",
        watchOut:
          "Not LaTeX-aware, so avoid pasting raw `.tex` macros directly into the web editor.",
      },
      {
        toolSlug: "languagetool",
        role: "Best Open-Source & Privacy-Friendly Grammar Checker",
        whyItFits:
          "Can be self-hosted locally with VS Code and TeX extensions, catching grammar and punctuation errors without sending unpublished drafts to third-party APIs.",
        watchOut:
          "Less tailored to domain-specific academic phrasing than Writefull or Paperpal.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Preserve technical meaning over stylistic flair",
        detail:
          "Choose domain-trained editors (Writefull, Paperpal, Trinka) that respect precise scientific verbs like 'suggests' vs 'proves'.",
      },
      {
        step: "2. Match the editor to LaTeX vs Word",
        detail:
          "Use Writefull or self-hosted LanguageTool for `.tex` files so macros stay intact; use Paperpal or Trinka for `.docx` submissions.",
      },
      {
        step: "3. Avoid generic LLM rewrites that trigger AI tone flags",
        detail:
          "Reject overly ornate synonyms ('delve', 'tapestry', 'underscore') and edit sentence-by-sentence rather than regenerating whole paragraphs.",
      },
      {
        step: "4. Follow publisher AI disclosure policies",
        detail:
          "Check IEEE, Nature, and Elsevier guidelines; most allow language polishing without disclosure or with a brief methods note, while banning AI authorship.",
      },
    ],
    faqs: [
      {
        question: "Will using Writefull or Paperpal trigger AI detectors at journals?",
        answer:
          "Targeted grammar and phrasing suggestions rarely trigger false positives, whereas pasting entire sections into general chatbots for full rewrites dramatically increases AI-style homogeneity.",
      },
      {
        question: "Why is Grammarly often less effective than Writefull for STEM papers?",
        answer:
          "Grammarly optimizes for general business prose and frequently flags passive voice, domain acronyms, or LaTeX syntax that are standard in IEEE and Nature manuscripts.",
      },
      {
        question: "Do journals require disclosing AI grammar tools?",
        answer:
          "Policies vary: Elsevier and Springer Nature allow basic grammar and spelling checks without formal disclosure, while heavier generative rewriting must be disclosed in the methods or acknowledgments.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-mcp-servers-for-academic-literature-and-pdf-search",
    question:
      "What Are the Best MCP Servers for Academic Literature and PDF Search?",
    metaDescription:
      "Connect Claude Code, Cursor, or local agents to your Zotero library, PDFs, and technical docs using Zotero MCP, Context7, Desktop Commander MCP, and FastMCP.",
    pillar: "developer",
    topicTag: "MCP & Research Agents",
    directAnswer:
      "The best MCP servers for academic literature and PDF search are Zotero MCP for querying your local library, annotations, and BibTeX keys; Desktop Commander MCP for local PDF file and terminal workflows; Context7 for up-to-date scientific library docs; and FastMCP when wrapping custom OpenAlex or arXiv APIs.",
    recommendations: [
      {
        toolSlug: "zotero-mcp",
        role: "Local Zotero Library & Annotation MCP Server",
        whyItFits:
          "Exposes your Zotero collections, full-text PDF search, highlights, and real BibTeX citation keys directly to Claude Code, Cursor, or Claude Desktop.",
        watchOut:
          "Requires Zotero 7 local API access or a configured Zotero Web API key to index attachments.",
      },
      {
        toolSlug: "desktop-commander-mcp",
        role: "Local Filesystem & PDF Tooling MCP Server",
        whyItFits:
          "Lets agents search local PDF folders, invoke MinerU or Marker PDF CLI scripts, and inspect extracted Markdown without manual copy-paste.",
        watchOut:
          "Grants local shell and filesystem access, so restrict allowed directories before running autonomous loops.",
      },
      {
        toolSlug: "context7",
        role: "Version-Accurate Technical & Scientific Library Docs MCP",
        whyItFits:
          "Injects current documentation for PyTorch, JAX, SciPy, and LaTeX tooling directly into coding agents so research scripts avoid deprecated APIs.",
        watchOut:
          "Covers software libraries and developer documentation rather than peer-reviewed journal articles.",
      },
      {
        toolSlug: "sequential-thinking-mcp",
        role: "Structured Multi-Step Synthesis Reasoning Server",
        whyItFits:
          "Gives research agents an explicit scratchpad for breaking down multi-paper comparisons, experimental controls, and conflicting findings.",
        watchOut:
          "Adds token overhead; reserve it for complex synthesis rather than simple keyword lookups.",
      },
      {
        toolSlug: "fastmcp",
        role: "Python Framework for Custom arXiv & OpenAlex MCP Servers",
        whyItFits:
          "Lets researchers wrap OpenAlex, PubMed, or internal lab SQLite databases into a typed MCP server in under 50 lines of Python.",
        watchOut:
          "You own rate-limiting, caching, and schema validation for any custom academic API you wrap.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Ground agent citations in your verified Zotero library",
        detail:
          "Connect Zotero MCP so the agent retrieves real citation keys and PDF highlights instead of guessing references from memory.",
      },
      {
        step: "2. Keep PDF parsing local and deterministic",
        detail:
          "Pair Desktop Commander MCP with local Markdown exports so agents read structured text and LaTeX equations rather than raw binary PDFs.",
      },
      {
        step: "3. Scope tool permissions tightly",
        detail:
          "Enable read-only modes for reference databases and restrict filesystem roots to your active project workspace.",
      },
      {
        step: "4. Build a thin FastMCP wrapper for niche APIs",
        detail:
          "When public registries lack a clean PubMed, ClinicalTrials, or OpenAlex server, write a minimal read-only FastMCP tool with response truncation.",
      },
    ],
    faqs: [
      {
        question: "Can Zotero MCP prevent coding agents from hallucinating citations in LaTeX?",
        answer:
          "Yes. By instructing the agent to query Zotero MCP and only cite returned Better BibTeX keys, you eliminate invented references during manuscript drafting.",
      },
      {
        question: "Do MCP servers work across both Claude Code and Cursor?",
        answer:
          "Yes. Standard stdio and Streamable HTTP MCP servers work interchangeably across Claude Code, Cursor, Windsurf, Cline, and other MCP-compatible clients.",
      },
      {
        question: "Should I feed raw PDFs directly through an MCP server?",
        answer:
          "Pre-converting PDFs to Markdown with MinerU or Marker PDF first yields much cleaner math, tables, and lower token usage than streaming raw PDF text chunks.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-ai-scraping-and-automation-stacks-for-researchers",
    question:
      "What Are the Best AI Scraping and Automation Stacks for Researchers?",
    metaDescription:
      "Build reproducible web data collection and literature monitoring stacks with Firecrawl, Apify, n8n, Tavily, and Exa.",
    pillar: "developer",
    topicTag: "Scraping & Automation",
    directAnswer:
      "The strongest AI scraping and automation stack for researchers pairs Exa or Tavily for semantic web discovery, Firecrawl for converting web pages and PDFs into clean LLM-ready Markdown, Apify for scalable browser-rendered extraction, and self-hosted n8n to orchestrate scheduled pipelines, deduplication, and database storage.",
    recommendations: [
      {
        toolSlug: "firecrawl",
        role: "Clean Web-to-Markdown & Structured Extraction API",
        whyItFits:
          "Crawls documentation sites, preprints, and HTML articles into crisp Markdown or JSON schemas without writing fragile BeautifulSoup selectors.",
        watchOut:
          "Credit consumption grows quickly on deep recursive crawls unless you set strict URL include/exclude patterns.",
      },
      {
        toolSlug: "apify",
        role: "Scalable Actor Marketplace & Anti-Bot Scraping",
        whyItFits:
          "Offers pre-built Actors for Google Scholar, academic directories, and JavaScript-heavy portals with managed proxies and scheduled dataset exports.",
        watchOut:
          "Verify terms of service and robots.txt rules before running high-volume academic portal scrapes.",
      },
      {
        toolSlug: "n8n",
        role: "Self-Hostable Workflow Orchestrator",
        whyItFits:
          "Connects webhooks, scheduled cron triggers, LLM extraction nodes, and Postgres/Notion sinks with full local control and zero per-step SaaS markup when self-hosted.",
        watchOut:
          "Requires basic Docker maintenance and secret management when self-hosted on a lab VPS.",
      },
      {
        toolSlug: "exa",
        role: "Neural Search API for Research & Technical Discovery",
        whyItFits:
          "Finds semantically similar papers, GitHub repos, and technical blog posts by meaning rather than exact keyword overlap, returning clean page text.",
        watchOut:
          "Less suited for exhaustive Boolean recall than dedicated bibliographic indexes like OpenAlex.",
      },
      {
        toolSlug: "tavily",
        role: "Agent-Optimized Real-Time Web Search API",
        whyItFits:
          "Returns concise, pre-cleaned search snippets and domain-filtered results tailored for multi-step AI research agents.",
        watchOut:
          "Snippet depth is optimized for LLM context windows rather than full archival scraping.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Use official APIs before scraping HTML",
        detail:
          "Query OpenAlex, Crossref, or arXiv APIs first; reserve Firecrawl and Apify for grey literature, policy PDFs, and web portals lacking APIs.",
      },
      {
        step: "2. Standardize on Markdown + JSON schema outputs",
        detail:
          "Extract structured fields with explicit source URLs and retrieval timestamps so every downstream dataset remains reproducible.",
      },
      {
        step: "3. Deduplicate and rate-limit inside your orchestrator",
        detail:
          "Use n8n with a Postgres or SQLite table to skip already-processed URLs and respect polite crawl intervals.",
      },
      {
        step: "4. Archive raw snapshots alongside AI summaries",
        detail:
          "Store original HTML or Markdown before running LLM extraction so you can re-parse fields later without re-scraping.",
      },
    ],
    faqs: [
      {
        question: "When should researchers choose Firecrawl over Apify?",
        answer:
          "Use Firecrawl when you want clean Markdown or JSON extraction from standard web pages and docs; choose Apify when you need managed proxies, pre-built site Actors, or heavy browser automation.",
      },
      {
        question: "Is n8n better than Zapier for academic data pipelines?",
        answer:
          "Yes for technical labs: self-hosted n8n avoids per-task pricing spikes, handles large JSON payloads and Python/JS code nodes, and keeps sensitive data on institutional servers.",
      },
      {
        question: "How do Exa and Tavily differ in research agents?",
        answer:
          "Exa excels at semantic similarity search (finding papers or repos like a seed URL), while Tavily excels at fast, grounded real-time web lookup for agent tool calls.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "claude-code-vs-codex-cli-vs-aider-for-terminal-research-coding",
    question:
      "Claude Code vs Codex CLI vs Aider: Which Is Best for Terminal Research Coding?",
    metaDescription:
      "Compare Claude Code, Codex CLI, Aider, and Gemini CLI for SSH clusters, Python experiments, LaTeX repos, and reproducible terminal research coding.",
    pillar: "developer",
    topicTag: "Terminal Coding Agents",
    directAnswer:
      "For terminal research coding over SSH or local repos, Claude Code leads on multi-file agentic refactoring, test-driven debugging, and MCP integration. Choose Codex CLI for sandboxed OpenAI reasoning and tight patch workflows, or Aider when you need open-source, model-agnostic Git commits across local or institutional LLM endpoints.",
    recommendations: [
      {
        toolSlug: "claude-code",
        role: "Best All-Around Agentic Terminal Coder",
        whyItFits:
          "Navigates large Python/C++/LaTeX repos autonomously, runs pytest and bash diagnostics, connects to MCP servers (like Zotero or Context7), and excels at complex debugging.",
        watchOut:
          "Tied to Anthropic models and usage-based API or Claude Pro/Max subscription limits.",
      },
      {
        toolSlug: "codex-cli",
        role: "Best OpenAI Sandboxed Terminal Agent",
        whyItFits:
          "Open-source CLI with strong OS-level sandboxing, crisp diff approvals, and high-reasoning OpenAI coding models well-suited to algorithmic and math-heavy scripts.",
        watchOut:
          "Smaller third-party plugin ecosystem than IDE-based agents and optimized primarily for OpenAI models.",
      },
      {
        toolSlug: "aider",
        role: "Best Open-Source, Model-Agnostic Git Pair Programmer",
        whyItFits:
          "Works with any LLM provider (Anthropic, OpenAI, DeepSeek, or local Ollama/vLLM on lab GPUs) and produces clean, atomic Git commits for every edit.",
        watchOut:
          "Less autonomous for open-ended multi-command bash exploration than Claude Code unless explicitly guided.",
      },
      {
        toolSlug: "gemini-cli",
        role: "Best Generous Free-Tier & Huge-Context CLI Agent",
        whyItFits:
          "Open-source terminal agent with a 1M-token context window and generous free OAuth quota, ideal for ingesting massive experiment logs or whole codebases.",
        watchOut:
          "Check data-retention settings on free tiers before using it on unpublished or proprietary research code.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Check model and privacy constraints first",
        detail:
          "Use Aider with local vLLM/Ollama if code cannot leave your cluster; use Claude Code or Codex CLI when zero-data-retention commercial APIs are approved.",
      },
      {
        step: "2. Enforce Git worktrees and automated tests",
        detail:
          "Run terminal agents inside a dedicated Git branch with fast pytest or simulation checks so every change is verifiable and reversible.",
      },
      {
        step: "3. Measure performance on SSH and HPC workflows",
        detail:
          "Prefer pure CLI tools that run cleanly inside `tmux` over remote SSH without requiring heavy desktop IDE tunnels.",
      },
      {
        step: "4. Keep data and compute scripts decoupled",
        detail:
          "Prevent agents from modifying raw dataset directories or launching unbudgeted multi-GPU SLURM jobs without explicit confirmation.",
      },
    ],
    faqs: [
      {
        question: "Can I run Claude Code, Codex CLI, or Aider over SSH on a university GPU cluster?",
        answer:
          "Yes. All three are terminal-native tools that run cleanly inside SSH and `tmux` sessions without needing a local GUI.",
      },
      {
        question: "Which terminal agent is best for editing LaTeX papers alongside Python experiment code?",
        answer:
          "Claude Code excels when paired with MCP servers and local `latexmk`, while Aider is great for surgical, Git-committed edits across `.py` and `.tex` files.",
      },
      {
        question: "How do I keep a terminal coding agent from accidentally deleting experiment outputs?",
        answer:
          "Use sandboxed approval modes (default in Codex CLI and Claude Code), commit scripts to Git before starting, and store raw results in read-only directories.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-mcp-registries-and-directories-for-discovering-verified-servers",
    question:
      "What Are the Best MCP Registries and Directories for Discovering Verified Servers?",
    metaDescription:
      "Find audited, maintained Model Context Protocol servers using Smithery, Glama, the official MCP Reference Servers repo, and Composio.",
    pillar: "developer",
    topicTag: "MCP Ecosystem",
    directAnswer:
      "To discover reliable MCP servers without risking unmaintained or malicious packages, start with the official MCP Reference Servers repository for core primitives, Glama for security inspection grades and open-source metadata, Smithery for one-command CLI installation and hosted endpoints, and Composio for managed OAuth SaaS integrations.",
    recommendations: [
      {
        toolSlug: "smithery",
        role: "Largest MCP Registry & One-Command CLI Installer",
        whyItFits:
          "Indexes thousands of community and official MCP servers with usage telemetry, typed config schemas, hosted remote endpoints, and instant client setup.",
        watchOut:
          "Community listings vary in quality; inspect the linked GitHub repo and commit recency before granting filesystem or token scopes.",
      },
      {
        toolSlug: "glama",
        role: "Security-Audited MCP Directory & Inspector",
        whyItFits:
          "Displays license checks, security/inspection badges, Dockerfile buildability, and exposed tool schemas so developers can vet servers before installation.",
        watchOut:
          "Automated security badges do not replace reviewing source code for servers that touch production secrets.",
      },
      {
        toolSlug: "mcp-reference-servers",
        role: "Official Anthropic / MCP Reference Implementations",
        whyItFits:
          "Provides canonical, well-maintained baseline servers (Filesystem, Fetch, Git, Memory, Time, Sequential Thinking) and serves as the gold standard for protocol compliance.",
        watchOut:
          "Intentionally limited to core primitives rather than third-party SaaS connectors.",
      },
      {
        toolSlug: "composio",
        role: "Managed OAuth & Enterprise SaaS MCP Platform",
        whyItFits:
          "Handles OAuth token refresh, multi-tenant auth, and rate-limited connectors for GitHub, Slack, Notion, Linear, and Google Workspace out of the box.",
        watchOut:
          "Routes third-party tool calls through Composio's managed layer, which may require security review for regulated teams.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Prefer official vendor or reference servers first",
        detail:
          "Check `mcp-reference-servers` or the vendor's official GitHub org before installing community wrappers for sensitive tools.",
      },
      {
        step: "2. Audit exposed tool schemas and permissions",
        detail:
          "Use Glama or local inspection to verify exactly which tools, shell commands, and network hosts an MCP server can access.",
      },
      {
        step: "3. Pin versions instead of running unpinned `npx -y`",
        detail:
          "Lock package versions or Docker image digests to prevent supply-chain rug pulls on auto-updated MCP servers.",
      },
      {
        step: "4. Separate local stdio tools from managed OAuth connectors",
        detail:
          "Run filesystem and Git servers locally via stdio, and use Composio or official remote MCP servers for multi-user OAuth SaaS apps.",
      },
    ],
    faqs: [
      {
        question: "Are all MCP servers listed on Smithery and Glama audited for security?",
        answer:
          "No. While Glama runs automated inspection checks and Smithery tracks usage and metadata, both list community servers that you should vet like any open-source npm or PyPI dependency.",
      },
      {
        question: "What is the safest way to test a new MCP server?",
        answer:
          "Run it inside a containerized environment or with minimal read-only API tokens first, and inspect its tool descriptions to rule out prompt-injection payloads.",
      },
      {
        question: "When should I build my own MCP server instead of using a registry?",
        answer:
          "Build a small custom FastMCP server whenever you need internal database access, strict response truncation, or tailored domain schemas not covered by official servers.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "how-to-automate-daily-arxiv-and-journal-alerts-with-n8n-or-make",
    question:
      "How Do You Automate Daily arXiv and Journal Alerts with n8n or Make?",
    metaDescription:
      "Step-by-step guide to automating daily arXiv, OpenAlex, and journal digests to Slack, Notion, or email using n8n, Make, Pipedream, and Activepieces.",
    pillar: "developer",
    topicTag: "Research Automation",
    directAnswer:
      "To automate daily arXiv and journal alerts, schedule a cron trigger in n8n or Make to query the free arXiv RSS/API and OpenAlex Works API, deduplicate seen paper IDs in a lightweight database, score relevance with an LLM node, and deliver a concise digest to Slack, email, or Zotero.",
    recommendations: [
      {
        toolSlug: "n8n",
        role: "Best Self-Hosted & LLM-Native Workflow Engine",
        whyItFits:
          "Combines cron schedules, HTTP requests to arXiv/OpenAlex, built-in AI Agent/LLM summarization nodes, and Postgres/SQLite deduplication with zero per-operation SaaS fees when self-hosted.",
        watchOut:
          "Requires hosting a Docker container or paying for n8n Cloud.",
      },
      {
        toolSlug: "make",
        role: "Best Visual No-Code Automation Platform",
        whyItFits:
          "Offers intuitive visual branching, RSS/HTTP modules, and native Slack, Notion, and Gmail connectors for researchers who prefer zero server maintenance.",
        watchOut:
          "Per-operation pricing can escalate if you loop over hundreds of daily arXiv abstracts individually instead of batching.",
      },
      {
        toolSlug: "pipedream",
        role: "Best Developer-Friendly Serverless Workflow Runner",
        whyItFits:
          "Lets you drop native Python or Node.js steps directly between API triggers and Slack/email actions with built-in key-value data stores for deduplication.",
        watchOut:
          "Free-tier credit limits tighten quickly if you run high-frequency polling schedules.",
      },
      {
        toolSlug: "activepieces",
        role: "Open-Source Zapier/Make Alternative",
        whyItFits:
          "Lightweight, MIT-licensed visual automation builder that is easy to self-host for lab teams wanting simple arXiv-to-Slack digests.",
        watchOut:
          "Smaller connector catalog than Make or n8n for niche enterprise tools.",
      },
      {
        toolSlug: "openalex",
        role: "Free Multi-Journal Bibliographic Data Source",
        whyItFits:
          "Covers peer-reviewed journals, conferences, and preprints with a fast, filterable JSON API (`from_publication_date`, concepts, institutions, and DOIs).",
        watchOut:
          "Include a `mailto:` parameter in your requests to use the polite pool with higher rate limits.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Query arXiv and OpenAlex via structured APIs",
        detail:
          "Filter by category (`cs.AI`, `q-bio.GN`) or OpenAlex topic IDs and `from_publication_date` so you only fetch papers published in the last 24 hours.",
      },
      {
        step: "2. Deduplicate paper IDs before calling any LLM",
        detail:
          "Store processed arXiv IDs and DOIs in SQLite, Postgres, or a Data Store so reruns never waste tokens or spam your lab channel.",
      },
      {
        step: "3. Batch abstracts into a structured relevance filter",
        detail:
          "Send 10 to 20 titles and abstracts per LLM call with a strict JSON rubric (relevance 1–5, 1-sentence takeaway) to keep daily costs under a few cents.",
      },
      {
        step: "4. Deliver digests with canonical links and BibTeX-ready DOIs",
        detail:
          "Format Slack or email summaries with direct PDF/DOI links so teammates can save relevant papers into Zotero in one click.",
      },
    ],
    faqs: [
      {
        question: "Should I use n8n or Make for daily arXiv alerts?",
        answer:
          "Choose n8n if you want self-hosting, unlimited batch looping, and custom code nodes; choose Make if you want a managed no-code visual builder and keep daily paper volume modest.",
      },
      {
        question: "Does the OpenAlex API require a paid key for journal alerts?",
        answer:
          "No. OpenAlex provides free, open API access to over 250M scholarly works; adding your email via the `mailto` query parameter unlocks faster polite-pool rate limits.",
      },
      {
        question: "How do I stop LLM alert digests from hallucinating paper claims?",
        answer:
          "Pass only the official title and abstract from arXiv or OpenAlex, constrain output to a strict JSON schema, and include the direct DOI or arXiv link for human verification.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-sandboxed-code-execution-tools-for-ai-research-agents",
    question:
      "What Are the Best Sandboxed Code Execution Tools for AI Research Agents?",
    metaDescription:
      "Safely run LLM-generated Python, R, and browser scripts for data analysis and research agents using E2B, Browserbase, OpenHands, and FastMCP.",
    pillar: "developer",
    topicTag: "Agent Sandboxes",
    directAnswer:
      "For safely running LLM-generated Python, R, or shell scripts inside AI research agents, E2B is the gold standard thanks to sub-second Firecracker microVMs with stateful code-interpreter sessions. Pair it with Browserbase for isolated cloud browser execution, OpenHands for containerized software-engineering sandboxes, and FastMCP to expose safe tool boundaries.",
    recommendations: [
      {
        toolSlug: "e2b",
        role: "Sub-Second Firecracker MicroVM Code Sandbox",
        whyItFits:
          "Spins up isolated Linux microVMs in under 200ms with persistent Python/Jupyter state, file uploads, matplotlib chart capture, and clean Python/TypeScript SDKs.",
        watchOut:
          "Long-running GPU training jobs are better dispatched to dedicated compute rather than ephemeral CPU sandboxes.",
      },
      {
        toolSlug: "browserbase",
        role: "Isolated Headless Cloud Browser Sandbox",
        whyItFits:
          "Executes untrusted web scraping, PDF downloads, and authenticated browser steps inside isolated cloud Chromium sessions with session replay and proxy support.",
        watchOut:
          "Purpose-built for browser execution rather than arbitrary Python scientific computing.",
      },
      {
        toolSlug: "openhands",
        role: "Open-Source Containerized Agent Runtime",
        whyItFits:
          "Runs autonomous coding and data-analysis agents inside isolated Docker sandboxes with full bash, Python, and browser tooling that you can self-host.",
        watchOut:
          "Self-hosted Docker sandboxes require careful host network isolation and resource limits on shared servers.",
      },
      {
        toolSlug: "fastmcp",
        role: "Typed Tool Boundary Layer for Sandboxed Execution",
        whyItFits:
          "Wraps sandboxed E2B or containerized runners behind strict MCP input schemas, output size caps, and execution timeouts.",
        watchOut:
          "Provides the protocol interface, not hardware virtualization itself—always pair it with a real microVM or container.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Never run untrusted LLM code via bare `exec()`",
        detail:
          "Always isolate generated Python and shell commands in Firecracker microVMs (E2B) or locked-down containers to protect host files and credentials.",
      },
      {
        step: "2. Enforce strict CPU, RAM, disk, and egress limits",
        detail:
          "Cap execution timeouts and restrict outbound network access so a buggy agent loop cannot hang servers or exfiltrate datasets.",
      },
      {
        step: "3. Preserve stateful sessions for iterative data science",
        detail:
          "Use stateful code-interpreter sandboxes so agents can load a CSV once, inspect columns, run regressions, and render charts across turns.",
      },
      {
        step: "4. Capture stdout, stderr, and generated artifacts cleanly",
        detail:
          "Return structured error tracebacks and saved plots/CSVs to the agent so it can self-correct without dumping megabytes of logs.",
      },
    ],
    faqs: [
      {
        question: "Why is E2B safer than a standard Docker container for AI-generated code?",
        answer:
          "E2B runs each sandbox inside a lightweight Firecracker microVM with its own Linux kernel, providing hardware-level isolation against container-escape vulnerabilities.",
      },
      {
        question: "Can AI research agents install arbitrary PyPI packages inside E2B?",
        answer:
          "Yes, E2B sandboxes support installing packages at runtime or baking heavy scientific stacks (NumPy, SciPy, PyTorch, R) into custom sandbox templates for instant startup.",
      },
      {
        question: "When should I add Browserbase alongside a code sandbox?",
        answer:
          "Add Browserbase whenever your research agent must navigate JavaScript-rendered portals, solve CAPTCHAs, or download files behind interactive web logins.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-open-source-agent-frameworks-for-multi-step-research-pipelines",
    question:
      "What Are the Best Open-Source Agent Frameworks for Multi-Step Research Pipelines?",
    metaDescription:
      "Compare LangGraph, Pydantic AI, CrewAI, Mastra, and Vercel AI SDK for building deterministic, auditable multi-step AI research agents.",
    pillar: "developer",
    topicTag: "Agent Frameworks",
    directAnswer:
      "For auditable multi-step research pipelines, LangGraph is best for stateful Python workflows with checkpointing, retries, and human-in-the-loop review, while Pydantic AI excels for strict typed extraction and clean Python ergonomics. TypeScript teams should choose Mastra or Vercel AI SDK, and use CrewAI for rapid role-based multi-agent prototypes.",
    recommendations: [
      {
        toolSlug: "langgraph",
        role: "Best Stateful Graph Orchestrator (Python & JS)",
        whyItFits:
          "Models research loops (search → screen → extract → critique) as explicit state graphs with persistent checkpointing, time-travel debugging, and human approval interrupts.",
        watchOut:
          "Steeper initial boilerplate than simple prompt chains for small single-step scripts.",
      },
      {
        toolSlug: "pydantic-ai",
        role: "Best Type-Safe Python Agent & Extraction Framework",
        whyItFits:
          "Enforces strict Pydantic schemas on tool inputs and structured research outputs with dependency injection, model-agnostic providers, and minimal abstraction overhead.",
        watchOut:
          "Younger ecosystem than LangGraph for complex long-running durable graph persistence.",
      },
      {
        toolSlug: "crewai",
        role: "Best Rapid Role-Based Multi-Agent Prototyping",
        whyItFits:
          "Lets you spin up distinct Researcher, Critic, and Synthesizer roles quickly with built-in task delegation and Flows for structured handoffs.",
        watchOut:
          "Unconstrained multi-agent chatter can burn tokens unless you bound iterations and use deterministic Flows.",
      },
      {
        toolSlug: "mastra",
        role: "Best TypeScript-Native Agent & Workflow Framework",
        whyItFits:
          "Combines typed multi-step workflows, RAG pipelines, evals, and MCP support in a cohesive TypeScript stack built for modern web research apps.",
        watchOut:
          "Less natural for Python-heavy scientific labs relying on PyTorch, Pandas, and SciPy.",
      },
      {
        toolSlug: "vercel-ai-sdk",
        role: "Best Streaming UI & Tool-Calling Primitives (TypeScript)",
        whyItFits:
          "Provides rock-solid multi-provider `generateObject` / `streamText` tool loops and React streaming hooks without heavy framework lock-in.",
        watchOut:
          "Requires pairing with a durable queue or database if you need multi-hour background research jobs.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Enforce typed schemas at every pipeline boundary",
        detail:
          "Validate citations, extracted metrics, and confidence scores with Pydantic or Zod so malformed LLM output fails fast and retries cleanly.",
      },
      {
        step: "2. Persist intermediate state for long research runs",
        detail:
          "Use checkpointing (LangGraph) or a database table so a rate-limit error at paper #48 does not discard work from papers #1–47.",
      },
      {
        step: "3. Bound loops with explicit budgets and stop criteria",
        detail:
          "Cap maximum search rounds, token spend, and tool retries to prevent infinite research loops.",
      },
      {
        step: "4. Add human-in-the-loop checkpoints before final synthesis",
        detail:
          "Pause after literature screening or data extraction so a researcher can approve the included corpus before generating the report.",
      },
    ],
    faqs: [
      {
        question: "Should I pick LangGraph or Pydantic AI for a Python research pipeline?",
        answer:
          "Pick Pydantic AI when you want clean, strongly typed tool calls and structured extraction with minimal framework weight; pick LangGraph when you need durable state checkpointing, branching cycles, and human-in-the-loop interrupts.",
      },
      {
        question: "Are multi-agent frameworks always better than a single agent with tools?",
        answer:
          "No. A deterministic workflow combining fixed code steps with a few focused, typed LLM calls is usually faster, cheaper, and easier to debug than an open-ended swarm of autonomous agents.",
      },
      {
        question: "Can these frameworks connect to MCP servers like Zotero MCP or Firecrawl?",
        answer:
          "Yes. LangGraph, Pydantic AI, Mastra, and Vercel AI SDK all support connecting to MCP servers as native tool providers.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "how-to-use-playwright-mcp-and-browserbase-for-authenticated-scraping",
    question:
      "How Do You Use Playwright MCP and Browserbase for Authenticated Scraping?",
    metaDescription:
      "Practical architecture for authenticated browser automation and scraping with Playwright MCP, Browserbase, Firecrawl, and Apify without brittle cookie hacks.",
    pillar: "developer",
    topicTag: "Browser Automation",
    directAnswer:
      "To run reliable authenticated scraping with AI agents, pair Browserbase's persistent cloud browser contexts (which store encrypted login cookies and handle stealth/proxies) with Playwright MCP's accessibility-tree navigation. Use Playwright MCP for interactive login and dynamic flows, then hand static pages to Firecrawl or Apify for faster extraction.",
    recommendations: [
      {
        toolSlug: "playwright-mcp",
        role: "Accessibility-Tree Browser Automation MCP Server",
        whyItFits:
          "Lets coding and research agents drive Chromium via structured DOM accessibility snapshots rather than fragile pixel clicking, cutting token cost and selector breakage.",
        watchOut:
          "Interactive browser turns are slower than direct HTTP calls; switch to API/Markdown extraction once you capture target URLs.",
      },
      {
        toolSlug: "browserbase",
        role: "Managed Cloud Chromium & Persistent Auth Contexts",
        whyItFits:
          "Provides persistent encrypted browser contexts, residential proxies, stealth fingerprinting, and live session debugging so authenticated sessions survive across runs.",
        watchOut:
          "Paid plans are needed for high concurrency, extended session retention, and advanced proxy pools.",
      },
      {
        toolSlug: "firecrawl",
        role: "Fast Post-Discovery Page-to-Markdown Extractor",
        whyItFits:
          "Converts public documentation, reports, and article URLs discovered during browser sessions into clean Markdown and structured JSON at a fraction of browser-agent cost.",
        watchOut:
          "Less suited than Browserbase + Playwright for complex multi-step MFA or stateful portal logins.",
      },
      {
        toolSlug: "apify",
        role: "Scheduled Production Scraping & Dataset Storage",
        whyItFits:
          "Ideal when you graduate a Playwright prototype into a recurring production scraper with proxy rotation, retries, and webhook exports.",
        watchOut:
          "Requires wrapping your script as an Actor if no pre-built store Actor covers your target portal.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Isolate credentials in persistent browser contexts",
        detail:
          "Authenticate once into a Browserbase Context or local Playwright storageState file instead of passing raw passwords through LLM prompts.",
      },
      {
        step: "2. Navigate via accessibility snapshots, not raw screenshots",
        detail:
          "Use Playwright MCP's structured accessibility tree so agents click deterministic roles and labels with fewer vision tokens.",
      },
      {
        step: "3. Respect site terms, rate limits, and institutional access rules",
        detail:
          "Never bypass publisher paywalls or violate university library license terms; use authenticated scraping only for accounts and data you are authorized to access.",
      },
      {
        step: "4. Export structured data and close sessions deterministically",
        detail:
          "Always close cloud browser sessions in a `finally` block and persist scraped records to JSON or Postgres as each page completes.",
      },
    ],
    faqs: [
      {
        question: "Why should I avoid putting login passwords inside an AI agent's system prompt?",
        answer:
          "Credentials in prompts can leak into logs, traces, or prompt-injected pages; pre-authenticated Browserbase contexts or environment-injected login helpers keep secrets out of LLM context.",
      },
      {
        question: "Can Playwright MCP connect directly to a remote Browserbase Chromium instance?",
        answer:
          "Yes. You can connect Playwright MCP over CDP (`--cdp-endpoint`) to a Browserbase session URL to combine MCP accessibility-tree control with cloud stealth and proxies.",
      },
      {
        question: "How do I handle MFA or CAPTCHAs during authenticated scraping?",
        answer:
          "Use Browserbase's Live View to complete initial human MFA once inside a persistent Context, then reuse that authenticated session cookie state for subsequent automated runs.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-ai-documentation-and-api-reference-platforms-for-dev-tools",
    question:
      "What Are the Best AI Documentation and API Reference Platforms for Dev Tools?",
    metaDescription:
      "Ship AI-ready developer docs, OpenAPI references, llms.txt, and MCP-indexed knowledge bases using Mintlify, Context7, Vercel, and GitHub MCP Server.",
    pillar: "developer",
    topicTag: "Developer Docs & DX",
    directAnswer:
      "For modern developer tools and SDKs, Mintlify is the best hosted documentation platform thanks to Git-synced MDX, interactive OpenAPI playgrounds, built-in `llms.txt` generation, and AI search. Pair it with Context7 so coding agents pull version-accurate snippets, Vercel for custom Next.js doc portals, and GitHub MCP Server for automated doc updates.",
    recommendations: [
      {
        toolSlug: "mintlify",
        role: "Best Hosted AI-Ready Docs & OpenAPI Platform",
        whyItFits:
          "Turns a Git MDX repo and OpenAPI spec into polished docs with interactive API playgrounds, automatic `llms.txt` / `llms-full.txt`, and built-in AI assistant search.",
        watchOut:
          "Custom domains, advanced analytics, and higher AI assistant quotas require paid Pro or Growth tiers.",
      },
      {
        toolSlug: "context7",
        role: "MCP Documentation Distribution for Coding Agents",
        whyItFits:
          "Indexes your public library docs so developers using Claude Code, Cursor, or Windsurf automatically fetch up-to-date API signatures instead of hallucinated older versions.",
        watchOut:
          "Requires well-structured Markdown/MDX docs and clean release tagging for best retrieval accuracy.",
      },
      {
        toolSlug: "vercel",
        role: "Best Hosting for Custom MDX & Interactive Doc Portals",
        whyItFits:
          "Deploys custom Next.js, Fumadocs, or Nextra documentation sites with instant PR previews, edge caching, and full control over custom interactive demos.",
        watchOut:
          "You maintain search indexing, OpenAPI rendering, and `llms.txt` generation yourself compared to Mintlify.",
      },
      {
        toolSlug: "github-mcp-server",
        role: "Automated PR-to-Docs Sync Workflow",
        whyItFits:
          "Lets coding agents inspect merged API PRs, flag stale parameters, and open synchronized documentation pull requests directly against your docs repo.",
        watchOut:
          "Always require human review on generated API docs before merging to production.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Keep docs in Git next to your OpenAPI or TypeScript types",
        detail:
          "Treat documentation as versioned MDX in Git so API changes and doc updates ship in the same pull request.",
      },
      {
        step: "2. Publish `llms.txt` and clean Markdown endpoints",
        detail:
          "Expose structured plain-text routes (`llms.txt`, `.md` pages) so AI agents and search engines parse your API without scraping noisy DOM chrome.",
      },
      {
        step: "3. Register your library with agent doc indexes",
        detail:
          "Ensure Context7 and standard crawlers can index your latest versioned docs to cut down user support issues caused by stale LLM training data.",
      },
      {
        step: "4. Include copy-pasteable, tested quickstarts",
        detail:
          "Verify every curl, Python, and TypeScript snippet in CI so both human developers and coding agents succeed on the first run.",
      },
    ],
    faqs: [
      {
        question: "Why does `llms.txt` matter for developer tool documentation?",
        answer:
          "`llms.txt` provides a concise, structured Markdown index of your key guides and API endpoints so AI coding assistants can fetch accurate context without burning tokens on HTML navigation.",
      },
      {
        question: "Should I use Mintlify or build custom docs on Vercel?",
        answer:
          "Use Mintlify if you want polished OpenAPI playgrounds, search, and `llms.txt` out of the box in an afternoon; build on Vercel if you need deeply customized interactive sandboxes or tight integration with your main web app.",
      },
      {
        question: "How do I keep API docs from drifting out of sync with SDK releases?",
        answer:
          "Generate API reference pages directly from OpenAPI or Zod/TypeScript schemas and use GitHub MCP Server in CI or PR reviews to flag undocumented breaking changes.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-full-stack-deployment-platforms-for-ai-agent-backends",
    question:
      "What Are the Best Full-Stack Deployment Platforms for AI Agent Backends?",
    metaDescription:
      "Deploy streaming AI agent frontends, long-running Python workers, pgvector databases, and code sandboxes with Vercel, Railway, Supabase, and E2B.",
    pillar: "developer",
    topicTag: "AI Agent Infra",
    directAnswer:
      "The cleanest production stack for AI agent backends pairs Vercel for streaming Next.js frontends and lightweight API routes, Railway for long-running Python/Node agent workers and MCP servers without serverless timeouts, Supabase for Postgres, auth, and `pgvector` embeddings, and E2B when agents must execute untrusted code.",
    recommendations: [
      {
        toolSlug: "railway",
        role: "Best Host for Long-Running Agent Workers & Python Backends",
        whyItFits:
          "Deploys FastAPI, LangGraph workers, Redis queues, and persistent MCP servers straight from GitHub with zero serverless execution-time ceilings and transparent usage billing.",
        watchOut:
          "Monitor container memory and egress usage on high-concurrency scraping or embedding workloads.",
      },
      {
        toolSlug: "supabase",
        role: "All-in-One Postgres, Auth, Storage & `pgvector` Layer",
        whyItFits:
          "Consolidates user authentication, row-level security, agent state checkpoints, file storage, and hybrid full-text + `pgvector` semantic search inside one managed Postgres instance.",
        watchOut:
          "For multi-million-vector corpora, tune HNSW indexes carefully and watch compute tier RAM limits.",
      },
      {
        toolSlug: "vercel",
        role: "Best Streaming Frontend & Edge API Host",
        whyItFits:
          "Delivers instant Git preview deploys, global edge routing, and native streaming support for Vercel AI SDK chat and research interfaces.",
        watchOut:
          "Serverless function duration caps make it a poor fit for multi-minute synchronous agent loops—offload those to Railway workers.",
      },
      {
        toolSlug: "e2b",
        role: "Isolated Code-Execution Layer for Agent Backends",
        whyItFits:
          "Keeps arbitrary agent-generated Python and shell execution completely isolated from your Railway backend and Supabase credentials.",
        watchOut:
          "Billed per sandbox compute second, so always terminate idle sandboxes explicitly.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Split streaming UI from long-running agent execution",
        detail:
          "Serve the React UI and auth checks from Vercel, and dispatch multi-minute research or scraping jobs to persistent workers on Railway.",
      },
      {
        step: "2. Store state, chat history, and vectors in one database",
        detail:
          "Start with Supabase Postgres + `pgvector` so relational metadata, user permissions, and embeddings stay transactionally consistent.",
      },
      {
        step: "3. Isolate untrusted tool execution outside your app VPC",
        detail:
          "Route LLM-generated code to E2B microVMs rather than executing scripts inside your Railway API container.",
      },
      {
        step: "4. Instrument token spend, latency, and job retries",
        detail:
          "Log per-run LLM costs, tool failure rates, and queue backlogs from day one so runaway agent loops never spike your bill.",
      },
    ],
    faqs: [
      {
        question: "Why not run my entire Python AI agent backend on Vercel Serverless?",
        answer:
          "Multi-step research agents often run for several minutes, maintain WebSocket/MCP connections, or load heavy Python packages—workloads that fit persistent Railway containers much better than serverless functions.",
      },
      {
        question: "Is Supabase `pgvector` enough for a production research RAG app?",
        answer:
          "Yes for most apps up to millions of chunks; keeping vectors inside Postgres lets you combine metadata filtering, row-level security, and semantic search in one query.",
      },
      {
        question: "How do Vercel and Railway communicate securely in production?",
        answer:
          "Have your Vercel API route authenticate the user via Supabase JWT, then enqueue a job or call your Railway backend over HTTPS with a shared signed service token.",
      },
    ],
    lastVerified: "2026-12-26",
  },
];
