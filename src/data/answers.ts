import type { AnswerPage } from "@/types/directory";
import { ANSWERS_WAVE3B } from "./answers-wave3b";

const BASE_ANSWERS: AnswerPage[] = [
  {
    slug: "best-ai-tools-for-latex-academic-papers-with-citation-verification",
    question: "What Are the Best AI Tools for LaTeX Academic Papers with Citation Verification?",
    metaDescription:
      "Stack of tools for writing LaTeX papers without broken macros or hallucinated citations: Overleaf, Writefull, Zotero, Scite, and CiteCheck for BibTeX.",
    pillar: "stem",
    topicTag: "LaTeX & Citations",
    directAnswer:
      "For LaTeX manuscripts with verified citations, pair Overleaf or VS Code LaTeX Workshop for compilation, Writefull for LaTeX-safe copy-editing, Zotero for Better BibTeX management, and Scite or CiteCheck for BibTeX to check DOIs and titles. CiteCheck for BibTeX retraction alerts are a Pro feature. Never trust a general LLM to generate raw BibTeX entries without Crossref or DOI validation.",
    recommendations: [
      {
        toolSlug: "overleaf",
        role: "Collaborative LaTeX IDE & Publisher Templates",
        whyItFits:
          "Compiles official IEEE, ACM, Springer, and NeurIPS `.cls` templates in the browser with native Zotero sync and Git integration.",
        watchOut:
          "Free-tier compile timeouts can fail on heavy TikZ figures or 100+ reference bibliographies.",
      },
      {
        toolSlug: "writefull",
        role: "LaTeX-Safe Academic Copy-Editor",
        whyItFits:
          "Integrates directly inside Overleaf and ignores math mode, macros, and `\\cite{}` keys while tightening scientific prose.",
        watchOut:
          "Does not verify whether your cited papers exist or support your claims.",
      },
      {
        toolSlug: "scite",
        role: "Smart Citation & Retraction Auditor",
        whyItFits:
          "Shows whether later studies support or contradict each citation and flags retracted references before submission.",
        watchOut:
          "Full Reference Check reports and Zotero badges require a paid plan after the trial.",
      },
      {
        toolSlug: "citecheck-bibtex",
        role: "Automated `.bib` DOI & Hallucination Checker",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. Free checks cover offline `.bib` hygiene and Crossref verification for the first 30 entries of the current file. Pro adds OpenAlex, retractions, and arXiv-to-published detection.",
        watchOut:
          "Always manually inspect preprints and workshop papers that lack standard DOIs.",
      },
      {
        toolSlug: "zotero",
        role: "Local Reference Library & Better BibTeX Sync",
        whyItFits:
          "Generates deterministic citation keys, auto-exports clean `.bib` files, and triggers built-in Retraction Watch warnings.",
        watchOut:
          "Requires installing the Better BibTeX plugin for optimal LaTeX key control.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Separate prose editing from citation generation",
        detail:
          "Use LaTeX-aware editors like Writefull or Paperpal for grammar, never an open-ended chatbot for inventing references.",
      },
      {
        step: "2. Anchor every `.bib` key in a real index",
        detail:
          "Import papers into Zotero via DOI or arXiv ID so metadata comes directly from Crossref or Semantic Scholar.",
      },
      {
        step: "3. Audit your `.bib` file before submission",
        detail:
          "Run CiteCheck for BibTeX Pro and Scite Reference Check to catch retracted papers, title mismatches, and missing required fields. Free CiteCheck checks do not include retractions.",
      },
      {
        step: "4. Compile cleanly in the target venue template",
        detail:
          "Verify zero undefined citations or overfull boxes in Overleaf or local LaTeX Workshop before uploading camera-ready files.",
      },
    ],
    faqs: [
      {
        question: "Why do general LLMs break LaTeX citations?",
        answer:
          "General LLMs predict plausible author-year combinations and DOIs from statistical patterns, often blending real authors with fabricated titles or wrong page numbers.",
      },
      {
        question: "Can I use Cursor or Claude Code to edit LaTeX papers safely?",
        answer:
          "Yes, when paired with local LaTeX Workshop, Zotero MCP, and a final CiteCheck for BibTeX pass so the agent only cites keys that already exist in your `.bib` file.",
      },
      {
        question: "Do IEEE and Springer allow AI copy-editing in LaTeX?",
        answer:
          "Most major STEM publishers permit AI-assisted grammar and language polishing (such as Writefull or Paperpal) provided authors disclose the tool and verify all scientific claims.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "best-ai-literature-review-tools-that-cite-real-papers",
    question: "What Are the Best AI Literature Review Tools That Cite Real Papers?",
    metaDescription:
      "Compare grounded AI literature review tools that retrieve real peer-reviewed papers instead of hallucinating citations: Elicit, Consensus, Scite, SciSpace, and Semantic Scholar.",
    pillar: "stem",
    topicTag: "Literature Review",
    directAnswer:
      "The most reliable AI literature review tools that cite real papers are Elicit for structured multi-paper extraction tables, Consensus for evidence-weighted empirical questions, Scite for supporting versus contrasting citation context, and Semantic Scholar for open bibliographic discovery. All four query indexed scholarly databases rather than generating citations from model memory.",
    recommendations: [
      {
        toolSlug: "elicit",
        role: "Structured Extraction & Systematic Screening",
        whyItFits:
          "Extracts methods, sample sizes, datasets, and findings into auditable tables where every cell links back to a verbatim PDF quote.",
        watchOut:
          "Free monthly credits run out quickly on large 50+ paper extraction runs.",
      },
      {
        toolSlug: "consensus",
        role: "Fast Empirical Consensus Synthesis",
        whyItFits:
          "Searches over 200M peer-reviewed papers with study-design filters and a Consensus Meter showing directional agreement.",
        watchOut:
          "Less suited for extracting custom multi-column data matrices from your own local PDFs.",
      },
      {
        toolSlug: "scite",
        role: "Citation Context & Credibility Verification",
        whyItFits:
          "Shows exact sentences where later papers support or contradict a study so you avoid citing discredited findings.",
        watchOut:
          "Smaller free tier compared to Semantic Scholar and Consensus.",
      },
      {
        toolSlug: "scispace",
        role: "Interactive PDF Reading & Math Explanation",
        whyItFits:
          "Combines literature search with an interactive copilot that explains dense equations, tables, and figures inside individual PDFs.",
        watchOut:
          "Double-check summarized numbers against the original tables before quoting in a review.",
      },
      {
        toolSlug: "semantic-scholar",
        role: "Free Open Bibliographic Index & API",
        whyItFits:
          "Provides completely free semantic search, citation velocity metrics, TLDR summaries, and an open API for research scripts.",
        watchOut:
          "Lacks multi-paper structured extraction tables unless paired with Elicit or custom scripts.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Confirm index-backed retrieval",
        detail:
          "Only use tools backed by real scholarly graphs (Semantic Scholar, OpenAlex, PubMed, Crossref) with clickable DOIs.",
      },
      {
        step: "2. Match the tool to your review stage",
        detail:
          "Use Consensus or Semantic Scholar for initial scoping, Elicit for structured extraction, and Scite for credibility auditing.",
      },
      {
        step: "3. Inspect verbatim quotes before citing",
        detail:
          "Open the highlighted passage in the underlying PDF to confirm sample sizes, confidence intervals, and caveats.",
      },
      {
        step: "4. Export clean BibTeX into Zotero",
        detail:
          "Centralize every keeper paper in Zotero so your manuscript bibliography stays synchronized and deduplicated.",
      },
    ],
    faqs: [
      {
        question: "Do these tools guarantee zero citation errors?",
        answer:
          "They eliminate fabricated paper titles by querying real databases, but AI summaries can still misstate nuances or effect sizes. Always read the primary paper before citing it.",
      },
      {
        question: "Which tool covers computer science and arXiv preprints best?",
        answer:
          "Semantic Scholar and Elicit have strong coverage of arXiv, ACL, NeurIPS, ICML, and IEEE venues.",
      },
      {
        question: "Which tool is best for biomedical and clinical studies?",
        answer:
          "Consensus and Elicit are strong choices because they index PubMed and let you filter by randomized controlled trials and meta-analyses.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "how-to-check-if-a-bibtex-citation-is-retracted-or-fake",
    question: "How Do You Check if a BibTeX Citation Is Retracted or Fake?",
    metaDescription:
      "Step-by-step workflow to detect hallucinated, mismatched, or retracted BibTeX references using CiteCheck for BibTeX, Zotero Retraction Watch, and Scite.",
    pillar: "stem",
    topicTag: "Citation Integrity",
    directAnswer:
      "To verify whether a BibTeX entry is fake or retracted, run the current `.bib` file through CiteCheck for BibTeX for Crossref title and DOI checks, use CiteCheck Pro or Zotero Retraction Watch for retraction alerts, and run a Scite Reference Check to flag retracted or contradicted papers before submission.",
    recommendations: [
      {
        toolSlug: "citecheck-bibtex",
        role: "Automated `.bib` Existence & Metadata Verifier",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. Parses local `.bib` files. Free online checks use Crossref for the first 30 entries; Pro adds OpenAlex, retractions, and arXiv-to-published detection.",
        watchOut:
          "Manual review is still needed for technical reports, theses, and non-DOI workshop papers.",
      },
      {
        toolSlug: "zotero",
        role: "Built-In Retraction Watch Screening",
        whyItFits:
          "Automatically cross-references every item in your library against the Retraction Watch database and highlights retracted items in red.",
        watchOut:
          "Requires valid DOIs or PMIDs on entries to match Retraction Watch reliably.",
      },
      {
        toolSlug: "scite",
        role: "Manuscript Reference Check & Editorial Notices",
        whyItFits:
          "Scans uploaded PDFs or drafts to surface retractions, expressions of concern, errata, and heavily contradicted studies.",
        watchOut:
          "Full manuscript Reference Check uploads require a paid subscription.",
      },
      {
        toolSlug: "semantic-scholar",
        role: "Manual Verification for CS/AI Preprints",
        whyItFits:
          "Quickly confirms whether an arXiv preprint was later published at a peer-reviewed conference so you cite the canonical venue.",
        watchOut:
          "Does not replace Retraction Watch for biomedical retraction flags.",
      },
      {
        toolSlug: "citeguard",
        role: "Maker Tool · In-Page BibTeX Retraction & DOI Audit",
        whyItFits:
          "CiteGuard, a LabBench ecosystem maker tool, checks retractions and corrections with Crossref and OpenAlex and flags 404 or mismatched DOIs on Google Scholar, arXiv, IEEE Xplore, and Overleaf. Free single-paper audit; Pro $15 lifetime or $29/year.",
        watchOut:
          "Bulk Overleaf and Scholar audits require Pro. It needs network access for the public Crossref and OpenAlex APIs.",
      }
    ],
    selectionRubric: [
      {
        step: "1. Validate every DOI and arXiv ID programmatically",
        detail:
          "Run CiteCheck for BibTeX to catch missing DOIs, title mismatches, and year mismatches. Free online checks cover the first 30 entries of the current file.",
      },
      {
        step: "2. Screen for retractions and expressions of concern",
        detail:
          "Import your final `.bib` into Zotero and verify zero red Retraction Watch banners appear.",
      },
      {
        step: "3. Check for contrasting or failed-replication evidence",
        detail:
          "Inspect high-stakes foundational citations in Scite to ensure key claims have not been overturned.",
      },
      {
        step: "4. Upgrade stale arXiv entries to published versions",
        detail:
          "Check Semantic Scholar or Crossref so you cite the final peer-reviewed journal or conference version where available.",
      },
    ],
    faqs: [
      {
        question: "What is the fastest sign of an AI-hallucinated BibTeX entry?",
        answer:
          "A DOI that returns 404 or resolves to a completely different paper, or real co-authors paired with a plausible-sounding title that does not appear on Google Scholar or Crossref.",
      },
      {
        question: "Is Zotero's Retraction Watch integration free?",
        answer:
          "Yes. Retraction Watch integration is built directly into Zotero at no cost and checks your library automatically.",
      },
      {
        question: "Should I ever cite a retracted paper?",
        answer:
          "Only if you are explicitly discussing the retraction itself (e.g., in a meta-research or fraud-analysis section) and clearly label it as retracted.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "how-to-convert-pdf-equations-and-tables-to-latex",
    question: "How Do You Convert PDF Equations and Tables to Clean LaTeX?",
    metaDescription:
      "Best tools and workflow for extracting accurate LaTeX equations and tables from scientific PDFs: Mathpix for interactive snips, MinerU and Marker PDF for local batch parsing.",
    pillar: "stem",
    topicTag: "PDF to LaTeX",
    directAnswer:
      "For quick single equations, tables, or handwritten notes, use Mathpix Snip to copy clean LaTeX in seconds. For batch-converting entire multi-column STEM PDFs privately at zero per-page cost, run open-source MinerU or Marker PDF locally, then normalize output with Pandoc and verify compilation in Overleaf or LaTeX Workshop.",
    recommendations: [
      {
        toolSlug: "mathpix",
        role: "Instant Interactive Equation & Table OCR",
        whyItFits:
          "Delivers the highest accuracy on dense multi-line equations, matrices, chemical structures, and scanned tables via desktop hotkey.",
        watchOut:
          "Free tier caps monthly snips and PDF pages; heavy batch jobs require a paid plan or API credits.",
      },
      {
        toolSlug: "mineru",
        role: "Open-Source Batch Scientific PDF Parser",
        whyItFits:
          "Preserves multi-column IEEE/ACM reading order and extracts LaTeX math, tables, and figures locally with zero per-page fees.",
        watchOut:
          "Best run on a workstation or server with an 8 GB+ GPU for fast throughput.",
      },
      {
        toolSlug: "marker-pdf",
        role: "Fast Local PDF-to-Markdown/LaTeX Converter",
        whyItFits:
          "Converts academic PDFs rapidly into clean Markdown with inline/display LaTeX blocks and supports optional LLM-assisted table cleanup.",
        watchOut:
          "Very dense nested multi-row tables may still need quick manual `tabular` touch-ups.",
      },
      {
        toolSlug: "pandoc",
        role: "Format Normalization & Markdown-to-LaTeX Bridge",
        whyItFits:
          "Converts extracted Markdown and math blocks cleanly into target `.tex` fragments or journal templates.",
        watchOut:
          "Complex custom LaTeX macros may need a custom Pandoc template or Lua filter.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Choose interactive vs. batch tooling",
        detail:
          "Use Mathpix for individual snips and handwritten derivations; use MinerU or Marker PDF for whole-paper or library-scale conversion.",
      },
      {
        step: "2. Keep sensitive PDFs local",
        detail:
          "For unpublished manuscripts or confidential grants, run MinerU or Marker PDF locally instead of uploading to cloud OCR APIs.",
      },
      {
        step: "3. Inspect table alignment and units",
        detail:
          "Check `\\multicolumn`, decimal alignment, and minus signs (`-` vs. `\\minus`) after OCR, as tables fail more often than prose.",
      },
      {
        step: "4. Compile-test immediately",
        detail:
          "Paste the extracted snippet into Overleaf or VS Code LaTeX Workshop to verify every required math package (`amsmath`, `amssymb`, `booktabs`) is loaded.",
      },
    ],
    faqs: [
      {
        question: "Why does copy-pasting equations directly from a PDF fail?",
        answer:
          "PDFs store positioned glyphs rather than semantic math trees, so raw copy-paste loses fractions, subscripts, superscripts, and Greek symbol encoding.",
      },
      {
        question: "Which open-source tool handles two-column IEEE PDFs best?",
        answer:
          "MinerU and Marker PDF both use dedicated layout-detection models that handle two-column STEM layouts far better than traditional text extractors like `pdftotext`.",
      },
      {
        question: "Can Mathpix convert handwritten whiteboard math to LaTeX?",
        answer:
          "Yes. Mathpix's mobile and desktop Snip apps handle handwritten equations and matrices reliably, which remains a major advantage over purely print-focused PDF parsers.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "how-to-anonymize-latex-manuscript-for-double-blind-review",
    question: "How Do You Anonymize a LaTeX Manuscript for Double-Blind Review?",
    metaDescription:
      "Checklist and tools to scrub author names, GitHub URLs, PDF metadata fields, and self-identifying citations from a LaTeX submission using LaTeX Preflight Pro and Overleaf.",
    pillar: "stem",
    topicTag: "Double-Blind Submission",
    directAnswer:
      "To anonymize a LaTeX manuscript for double-blind review, enable the venue's anonymous class option, strip author and acknowledgment blocks and personal GitHub links, clear PDF author metadata in the source, neutralize first-person self-citations, and run LaTeX Preflight Pro's double-blind audit. The free Preflight tier does not include anonymity checks.",
    recommendations: [
      {
        toolSlug: "latex-preflight",
        role: "Automated Double-Blind & Submission Leak Scanner",
        whyItFits:
          "Disclosure: made by the LabBench Index operator. Pro double-blind audit flags author blocks, affiliations, emails, ORCID, funding, repository URLs, self-identifying phrasing, and `pdfauthor` / `\\pdfinfo` `/Author` fields in LaTeX source.",
        watchOut:
          "Double-blind checks are Pro-only. The extension does not inspect a compiled PDF file, and figure screenshots still need a manual review.",
      },
      {
        toolSlug: "overleaf",
        role: "Clean Cloud Compilation & Template Verification",
        whyItFits:
          "Makes it easy to duplicate a submission branch with official NeurIPS, ICML, ACL, or IEEE anonymous class flags enabled.",
        watchOut:
          "Verify `\\hypersetup{pdfauthor={}, pdftitle={}}` is set so TeX does not embed author strings in PDF properties.",
      },
      {
        toolSlug: "latex-workshop",
        role: "Local VS Code Compilation & Regex Auditing",
        whyItFits:
          "Lets you run local `rg` searches across `.tex`, `.bib`, and `.svg` files alongside instant local `latexmk` builds.",
        watchOut:
          "Clean auxiliary build files before zipping source archives for submission.",
      },
      {
        toolSlug: "citecheck-bibtex",
        role: "Citation & Self-Reference Consistency Check",
        whyItFits:
          "Checks local `.bib` hygiene and, with online verification, whether cited DOIs and titles match Crossref records. It does not anonymize a manuscript.",
        watchOut:
          "Follow your venue's exact rule on whether prior work should be cited in third person rather than redacted as `[Anonymous]`.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Toggle the venue's official anonymous mode",
        detail:
          "Use `\\usepackage{neurips_2026}` (without `[final]`), `\\documentclass[anonymous]{acmart}`, or the exact conference flag.",
      },
      {
        step: "2. Scrub links, acknowledgments, and grants",
        detail:
          "Remove funding grant numbers, lab names, personal GitHub/Hugging Face URLs (use Anonymous GitHub instead), and local file paths in logs.",
      },
      {
        step: "3. Clear PDF metadata and embedded figures",
        detail:
          "Clear `pdfauthor`/`pdfcreator` in `hyperref` and inspect PNG/PDF figures for window titles, usernames, or watermarked lab logos.",
      },
      {
        step: "4. Run an automated preflight scan on the final PDF",
        detail:
          "Run LaTeX Preflight Pro's double-blind audit on the `.tex` source, then inspect the compiled PDF metadata yourself before uploading to OpenReview or HotCRP.",
      },
    ],
    faqs: [
      {
        question: "Should I replace my own prior papers with 'Anonymous et al.'?",
        answer:
          "Usually no—most conferences (NeurIPS, ICML, ACL, ACM) ask you to cite your prior published work in the third person ('Smith et al. showed...') so reviewers can verify the literature without knowing who authored the current submission.",
      },
      {
        question: "Can PDF metadata leak my identity even if my name is not visible on page 1?",
        answer:
          "Yes. `hyperref` or macOS/Word figure exports frequently embed `Author`, `Creator`, or local `/Users/yourname/` paths inside PDF metadata unless explicitly stripped.",
      },
      {
        question: "How should I share supplementary code anonymously?",
        answer:
          "Upload a stripped zip archive directly to the submission portal or host a clean mirror on Anonymous GitHub with commit history and author emails removed.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "free-ai-literature-review-tools-with-usable-free-tiers",
    question: "Which Free AI Literature Review Tools Have Actually Usable Free Tiers?",
    metaDescription:
      "Honest breakdown of STEM literature review tools with genuinely usable $0 tiers: Semantic Scholar, ResearchRabbit, Consensus, Elicit, and Zotero.",
    pillar: "stem",
    topicTag: "Free STEM Tools",
    directAnswer:
      "The strongest $0 literature review stack combines Semantic Scholar for unlimited open search, ResearchRabbit for completely free multi-seed citation graphs and Zotero sync, Consensus for unlimited basic empirical queries, and Elicit's free monthly credits for targeted extraction tables. Pair them with open-source Zotero to avoid paywalls.",
    recommendations: [
      {
        toolSlug: "semantic-scholar",
        role: "Unlimited Free Scholarly Search & TLDRs",
        whyItFits:
          "Completely free with no credit walls, offering semantic search, citation graphs, influential-citation flags, and an open API.",
        watchOut:
          "Does not provide LLM-generated multi-paper extraction tables.",
      },
      {
        toolSlug: "research-rabbit",
        role: "100% Free Citation Graph Discovery & Alerts",
        whyItFits:
          "All core collection graphs, author networks, new-paper email alerts, and Zotero sync are free for individual researchers.",
        watchOut:
          "Focuses on discovery rather than deep full-text PDF summarization.",
      },
      {
        toolSlug: "consensus",
        role: "Free Basic Empirical Literature Search",
        whyItFits:
          "Allows unlimited standard searches across peer-reviewed literature with study filters before requiring Pro credits.",
        watchOut:
          "Consensus Meter and Pro synthesis analyses are capped monthly on the free tier.",
      },
      {
        toolSlug: "elicit",
        role: "Free Monthly Credits for Structured Extraction",
        whyItFits:
          "Lets you build small structured evidence tables and test systematic screening workflows without entering a credit card.",
        watchOut:
          "Save your monthly credits for your final shortlisted 10–20 PDFs rather than broad exploratory searches.",
      },
      {
        toolSlug: "zotero",
        role: "Free Open-Source Library & PDF Reader",
        whyItFits:
          "Unlimited local PDF storage, Better BibTeX export, and Retraction Watch alerts at $0 forever.",
        watchOut:
          "Free Zotero cloud storage caps at 300 MB (use WebDAV or local sync to stay free).",
      },
    ],
    selectionRubric: [
      {
        step: "1. Do broad discovery on unlimited free indexes",
        detail:
          "Start in Semantic Scholar and ResearchRabbit so you never burn paid credits while narrowing keywords.",
      },
      {
        step: "2. Reserve capped AI credits for shortlisted papers",
        detail:
          "Spend free Consensus Pro analyses and Elicit extraction credits only on the 10–25 highest-signal papers.",
      },
      {
        step: "3. Own your library locally in Zotero",
        detail:
          "Avoid tools that lock your highlights or BibTeX exports behind a paid tier.",
      },
      {
        step: "4. Check university SSO licenses before paying",
        detail:
          "Many universities already cover Overleaf Pro, Writefull, or Scite via institutional email sign-in.",
      },
    ],
    faqs: [
      {
        question: "Is Connected Papers free to use?",
        answer:
          "Connected Papers gives 5 free graphs per month, which is handy for occasional checks, whereas ResearchRabbit offers unlimited free citation graphs.",
      },
      {
        question: "Can I run a full systematic review on free tiers alone?",
        answer:
          "Yes, by combining Semantic Scholar/PubMed exports, ResearchRabbit for snowballing, Zotero for deduplication, and free Elicit credits or local Python scripts for screening.",
      },
      {
        question: "Why do many AI paper tools cap free PDF uploads?",
        answer:
          "Full-text OCR and long-context LLM inference are expensive per PDF. Using local MinerU or Marker PDF lets you extract text for free before selective LLM analysis.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "how-to-find-related-papers-from-one-seed-paper",
    question: "How Do You Find Related Papers Starting From One Seed Paper?",
    metaDescription:
      "Fastest snowballing workflow to map prior, derivative, and co-cited literature from a single seed paper using Connected Papers, ResearchRabbit, Litmaps, and Semantic Scholar.",
    pillar: "stem",
    topicTag: "Citation Mapping",
    directAnswer:
      "To expand from a single seed paper, generate an instant similarity graph in Connected Papers to see Prior and Derivative Works, then add the top 5–8 papers into a ResearchRabbit collection for iterative multi-seed discovery and Zotero sync. Use Litmaps to plot the resulting bibliography chronologically and spot missing seminal works.",
    recommendations: [
      {
        toolSlug: "connected-papers",
        role: "Fastest Single-Seed Visual Snapshot",
        whyItFits:
          "Builds a clean co-citation and bibliographic-coupling graph from one DOI or title, with dedicated Prior Works and Derivative Works tabs.",
        watchOut:
          "Free accounts are limited to 5 graphs per month.",
      },
      {
        toolSlug: "research-rabbit",
        role: "Multi-Seed Iterative Snowballing",
        whyItFits:
          "Lets you grow from 1 seed paper to 10+ papers in a collection, continuously refining recommendations and syncing directly to Zotero.",
        watchOut:
          "Graph layouts can get dense if you mix unrelated subtopics in one collection.",
      },
      {
        toolSlug: "litmaps",
        role: "Chronological Timeline & Completeness Check",
        whyItFits:
          "Plots citations by publication year vs. citation count so you can trace how methods evolved and verify no landmark paper was missed.",
        watchOut:
          "Free tier caps at 2 maps and 100 articles per map.",
      },
      {
        toolSlug: "semantic-scholar",
        role: "Influential-Citation Filtering",
        whyItFits:
          "Separates incidental background citations from 'Highly Influential Citations' that directly built on the seed paper's method.",
        watchOut:
          "List-based UI rather than an interactive 2D graph.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Start with one high-signal seed paper",
        detail:
          "Pick a recent survey or a well-cited primary paper with at least 15–20 references so citation graphs have enough edges.",
      },
      {
        step: "2. Map backward (Prior) and forward (Derivative) work",
        detail:
          "Use Connected Papers or Semantic Scholar's Influential Citations to identify both foundational ancestors and newer follow-ups.",
      },
      {
        step: "3. Switch to multi-seed refinement",
        detail:
          "Move your best 5–10 papers into ResearchRabbit or Litmaps so recommendations triangulate your exact niche.",
      },
      {
        step: "4. Set up new-paper alerts",
        detail:
          "Enable ResearchRabbit or Litmaps monitoring on the collection so newly published papers citing your cluster hit your inbox.",
      },
    ],
    faqs: [
      {
        question: "Why can't Connected Papers build a graph for a brand-new arXiv preprint?",
        answer:
          "Co-citation graphs require incoming and outgoing citation edges in Semantic Scholar or OpenAlex. For a paper posted yesterday, use Semantic Scholar's semantic similarity or seed with the paper's key references instead.",
      },
      {
        question: "What is the difference between forward and backward snowballing?",
        answer:
          "Backward snowballing inspects the seed paper's reference list (older work); forward snowballing inspects newer papers that cite the seed paper.",
      },
      {
        question: "Can I export an entire citation graph to BibTeX?",
        answer:
          "Yes. Connected Papers, ResearchRabbit, and Litmaps all support exporting selected papers or full collections to `.bib` or RIS.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-ai-grammar-and-paraphrasing-tools-for-stem-manuscripts",
    question: "What Are the Best AI Grammar and Paraphrasing Tools for STEM Manuscripts?",
    metaDescription:
      "Compare academic-trained AI copy-editors for STEM papers: Writefull for Overleaf LaTeX, Paperpal for Word/submission checks, Trinka for technical style, and Wordvice AI.",
    pillar: "stem",
    topicTag: "Academic Copy-Editing",
    directAnswer:
      "For STEM manuscripts, avoid generic consumer grammar tools and use academic-trained editors instead: Writefull for native Overleaf LaTeX copy-editing, Paperpal for Microsoft Word polishing and journal readiness checks, Trinka for strict scientific style and consistency, or Wordvice AI when you want an optional human academic editor escalation path.",
    recommendations: [
      {
        toolSlug: "writefull",
        role: "Best for Overleaf & Conservative STEM Edits",
        whyItFits:
          "Trained on published scientific literature and integrated natively into Overleaf so equations, macros, and citations stay untouched.",
        watchOut:
          "Intentionally restrained—less helpful if you want heavy structural paragraph rewriting.",
      },
      {
        toolSlug: "paperpal",
        role: "Best for Word, ESL Polishing & Submission Pre-Checks",
        whyItFits:
          "Combines academic grammar fixes, tone tightening, word-count trimming, and automated journal readiness checks.",
        watchOut:
          "Review aggressive rewrite suggestions carefully to ensure quantitative qualifiers are preserved.",
      },
      {
        toolSlug: "trinka",
        role: "Best for Technical Style Guide Consistency",
        whyItFits:
          "Checks AMA/APA style rules, technical phrasing, inclusive language, and subject-specific conventions across STEM disciplines.",
        watchOut:
          "LaTeX workflow is less seamless than Writefull's native Overleaf sidebar.",
      },
      {
        toolSlug: "wordvice-ai",
        role: "Best for AI Editing + Human Editor Escalation",
        whyItFits:
          "Offers clean academic proofreading modes with a direct option to hand high-stakes submissions to human PhD subject editors.",
        watchOut:
          "No native Overleaf IDE integration.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Match the editor to your authoring environment",
        detail:
          "Pick Writefull for Overleaf/LaTeX; pick Paperpal or Trinka for Microsoft Word manuscripts.",
      },
      {
        step: "2. Audit technical meaning on every accepted diff",
        detail:
          "Verify that paraphrasing never turns 'statistically significant' into 'important' or alters causal vs. correlational wording.",
      },
      {
        step: "3. Protect equations, symbols, and citations",
        detail:
          "Use tools that parse LaTeX/Word fields natively rather than pasting raw source into web textboxes.",
      },
      {
        step: "4. Add a concise AI disclosure statement",
        detail:
          "Most journals ask for one sentence in Acknowledgments or Methods noting that an AI language tool was used for grammar editing only.",
      },
    ],
    faqs: [
      {
        question: "Why are generic grammar tools risky for STEM papers?",
        answer:
          "Consumer editors often flag valid passive voice in Methods sections, 'correct' domain-specific terms, or suggest casual synonyms that weaken scientific precision.",
      },
      {
        question: "Will using Writefull or Paperpal trigger AI detectors?",
        answer:
          "Light grammar fixes rarely cause issues, whereas heavy full-paragraph paraphrasing can smooth sentence burstiness and raise false-positive scores on detectors. Keep edits conservative.",
      },
      {
        question: "Do I need to disclose AI grammar tools to IEEE, Nature, or Elsevier?",
        answer:
          "Check the specific journal's author guidelines—many exempt basic spellcheckers while requesting a brief disclosure for LLM-based language polishing.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "overleaf-vs-typst-for-ieee-and-neurips-submissions",
    question: "Should You Use Overleaf or Typst for IEEE and NeurIPS Submissions?",
    metaDescription:
      "Practical verdict on Overleaf vs Typst for IEEE, NeurIPS, ICML, and arXiv papers—covering `.tex` source requirements, compile speed, and hybrid workflows.",
    pillar: "stem",
    topicTag: "Academic Typesetting",
    directAnswer:
      "Use Overleaf (or local VS Code LaTeX Workshop) for IEEE camera-ready papers and arXiv source uploads because publishers strictly require official `.tex` files. Typst is viable for PDF-only review stages like NeurIPS or ICML if you match formatting rules exactly, though most teams stick to LaTeX to avoid camera-ready conversion headaches.",
    recommendations: [
      {
        toolSlug: "overleaf",
        role: "Default Choice for Official IEEE/NeurIPS Templates",
        whyItFits:
          "Ships official, publisher-verified IEEEtran and NeurIPS templates with zero local TeX Live setup and easy co-author collaboration.",
        watchOut:
          "Paid tier or local compilation is recommended once papers grow large with heavy figures.",
      },
      {
        toolSlug: "typst",
        role: "Fast Modern Alternative for Reports, Theses & PDF-Only Venues",
        whyItFits:
          "Compiles in milliseconds with clean scripting, native BibTeX support, and community IEEE/NeurIPS-compatible templates.",
        watchOut:
          "IEEE and ACM production pipelines do not accept native `.typ` source files for camera-ready publishing.",
      },
      {
        toolSlug: "latex-workshop",
        role: "Fast Local LaTeX Alternative to Overleaf",
        whyItFits:
          "Eliminates Overleaf compile timeouts while keeping full `.tex` compatibility, Git version control, and AI coding agent support.",
        watchOut:
          "Requires installing TeX Live or TinyTeX locally.",
      },
      {
        toolSlug: "pandoc",
        role: "Document Conversion Escape Hatch",
        whyItFits:
          "Helps convert Markdown or Typst drafts toward LaTeX when migrating early technical notes into a conference template.",
        watchOut:
          "Complex custom layouts and floats still require manual LaTeX cleanup after conversion.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Check whether the venue demands `.tex` source",
        detail:
          "If IEEE, ACM, Springer, or arXiv requires TeX source files, start in LaTeX from day one.",
      },
      {
        step: "2. Verify template fidelity for PDF-only conferences",
        detail:
          "For NeurIPS/ICML review PDFs, verify exact margins, font metrics, line numbering, and checklist formatting before trusting an unofficial Typst template.",
      },
      {
        step: "3. Factor in co-author familiarity",
        detail:
          "Overleaf remains the lowest-friction collaboration tool when advisors or external co-authors expect browser track changes.",
      },
      {
        step: "4. Use local Git + LaTeX Workshop for heavy papers",
        detail:
          "Sync Overleaf via Git so you get fast local builds and coding-agent edits without losing browser review for co-authors.",
      },
    ],
    faqs: [
      {
        question: "Does NeurIPS allow papers typeset in Typst?",
        answer:
          "NeurIPS requires a PDF that strictly adheres to its style guidelines (fonts, margins, line numbers, checklist). While PDF-only submission makes Typst technically possible if pixel-faithful, official LaTeX templates eliminate any desk-rejection risk.",
      },
      {
        question: "Can I submit a Typst-compiled PDF to arXiv?",
        answer:
          "arXiv requires TeX source if the paper was generated from TeX; PDF-only submissions from non-TeX systems are allowed under specific rules, but TeX source remains strongly preferred for HTML/accessibility rendering.",
      },
      {
        question: "Where does Typst clearly beat Overleaf today?",
        answer:
          "PhD theses, lab technical reports, slide decks, homework, and grant appendices where you control the final PDF and want instant compilation.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-ai-detectors-for-academic-editorial-screening",
    question: "What Are the Best AI Detectors for Academic Editorial Screening?",
    metaDescription:
      "Objective guide to GPTZero and Originality.ai for academic editorial triage—including false-positive risks on ESL/STEM text and proper verification workflows.",
    pillar: "stem",
    topicTag: "Research Integrity",
    directAnswer:
      "No AI detector is accurate enough to serve as standalone proof of misconduct, especially on formulaic STEM or ESL prose. For responsible editorial triage, pair GPTZero (lower false positives, sentence highlights, writing history) or Originality.ai (strict API + plagiarism checks) with reference verification via Scite and CiteCheck for BibTeX.",
    recommendations: [
      {
        toolSlug: "gptzero",
        role: "Academic Triage & Writing-History Verification",
        whyItFits:
          "Offers sentence-level explanations, lower false-positive tuning for academic text, and Google Docs authorship playback.",
        watchOut:
          "Still flags heavily copy-edited or formulaic Methods sections occasionally.",
      },
      {
        toolSlug: "originality-ai",
        role: "Publisher Desk AI + Plagiarism API",
        whyItFits:
          "Combines high-sensitivity AI detection, plagiarism scanning, and pay-as-you-go REST API screening for journal workflows.",
        watchOut:
          "Higher sensitivity increases false positives on non-native English STEM writers—never auto-reject on score alone.",
      },
      {
        toolSlug: "citecheck-bibtex",
        role: "Objective Hallucination Signal (Far Higher Precision)",
        whyItFits:
          "Fabricated DOIs and non-existent references are concrete, verifiable evidence of unverified LLM output, unlike probabilistic prose scores.",
        watchOut:
          "Only inspects citations, not prose originality.",
      },
      {
        toolSlug: "scite",
        role: "Editorial Reference Integrity Check",
        whyItFits:
          "Flags retracted papers, mismatched citation support, and suspicious reference patterns in submitted manuscripts.",
        watchOut:
          "Requires paid institutional or individual access for bulk editorial screening.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Treat detector scores as triage, never proof",
        detail:
          "Use AI probability scores only to trigger human editorial review, never automated desk rejection or academic sanctions.",
      },
      {
        step: "2. Strip LaTeX and boilerplate before scanning",
        detail:
          "Remove equations, tables, bibliography lists, and standard ethics templates that distort statistical perplexity.",
      },
      {
        step: "3. Prioritize deterministic integrity checks",
        detail:
          "Check for fabricated citations with a `.bib` verifier such as CiteCheck for BibTeX, plus image and statistical review. These produce verifiable facts.",
      },
      {
        step: "4. Account for ESL and copy-editing false positives",
        detail:
          "Recognize that legitimate use of Writefull or Paperpal can make human-written STEM prose look statistically smoother to detectors.",
      },
    ],
    faqs: [
      {
        question: "Why do AI detectors flag legitimate STEM Methods sections?",
        answer:
          "Standardized experimental descriptions use predictable phrasing and low lexical variance, which statistical detectors often mistake for LLM output.",
      },
      {
        question: "Which detector has fewer false positives on non-native English authors?",
        answer:
          "GPTZero generally tunes more conservatively for academic and ESL prose than Originality.ai's aggressive Turbo mode, though both require human judgment.",
      },
      {
        question: "What is a more reliable sign of undisclosed LLM paper-mill submissions?",
        answer:
          "Hallucinated DOIs, irrelevant citations that do not support the cited sentence, impossible experimental parameters, and leftover prompt phrases are far more reliable signals than prose-only scores.",
      },
    ],
    lastVerified: "2026-12-28",
  },
  {
    slug: "best-mcp-servers-for-local-codebases-and-research-pdfs",
    question: "What Are the Best MCP Servers for Local Codebases and Research PDFs?",
    metaDescription:
      "Curated list of MCP servers for AI coding agents working on repos, documentation, browsers, and Zotero PDF libraries.",
    pillar: "developer",
    topicTag: "MCP Ecosystem",
    directAnswer:
      "The highest-leverage MCP servers for local codebases and research PDFs are the official MCP Reference Servers (filesystem and git), GitHub MCP Server for PRs and issues, Context7 for up-to-date library docs, Zotero MCP for querying local papers and notes, and Playwright MCP for automated UI and figure inspection.",
    recommendations: [
      {
        toolSlug: "mcp-reference-servers",
        role: "Core Local Filesystem, Git & Memory Tools",
        whyItFits:
          "Official Anthropic-maintained reference servers providing scoped local directory access, Git inspection, and fetch utilities.",
        watchOut:
          "Always scope filesystem roots to the specific repo or research folder—never expose your entire home directory.",
      },
      {
        toolSlug: "context7",
        role: "Live, Version-Accurate Library Documentation",
        whyItFits:
          "Injects current official docs and code examples for PyTorch, Next.js, FastAPI, and other fast-moving libraries directly into agent context.",
        watchOut:
          "Requires internet access to fetch up-to-date documentation indexes.",
      },
      {
        toolSlug: "zotero-mcp",
        role: "Local Research Paper & PDF Library Access",
        whyItFits:
          "Lets Claude Code or Cursor search your local Zotero collections, read PDF annotations, and pull verified BibTeX keys on demand.",
        watchOut:
          "Verify whether your chosen Zotero MCP reads the local SQLite/API directly or requires a Zotero Web API key.",
      },
      {
        toolSlug: "github-mcp-server",
        role: "Official GitHub Repo, Issue & PR Automation",
        whyItFits:
          "Gives coding agents structured access to issues, pull request diffs, CI logs, and code search without fragile shell scraping.",
        watchOut:
          "Use fine-grained personal access tokens restricted to the specific repositories you work on.",
      },
      {
        toolSlug: "playwright-mcp",
        role: "Browser Automation & Visual Verification",
        whyItFits:
          "Lets agents open local dev servers, inspect rendered DOM/accessibility trees, and verify interactive research dashboards.",
        watchOut:
          "Runs headless/headed browser processes that consume extra RAM on large test suites.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Keep your active MCP server count lean (3–5 max)",
        detail:
          "Every connected MCP server injects tool schemas into your LLM context window; load only the servers relevant to the current project.",
      },
      {
        step: "2. Prefer local stdio servers for private PDFs and code",
        detail:
          "Run filesystem, Git, and Zotero MCP servers locally over stdio so unpublished manuscripts never traverse third-party relays.",
      },
      {
        step: "3. Enforce least-privilege tokens and directory scopes",
        detail:
          "Pass read-only tokens where possible and restrict write permissions to the active workspace.",
      },
      {
        step: "4. Vet community servers via trusted registries",
        detail:
          "Check source code, stars, and security metadata on Smithery or Glama before executing unknown `npx` or `uvx` MCP packages.",
      },
    ],
    faqs: [
      {
        question: "Do I still need the Filesystem MCP server if I use Claude Code or Cursor?",
        answer:
          "Usually not for your current workspace—Claude Code and Cursor already have native file tools. Filesystem MCP is most useful when granting scoped access to an external folder (like a separate PDF archive) or in desktop clients.",
      },
      {
        question: "Where can I discover vetted MCP servers?",
        answer:
          "Start with the official MCP Reference Servers repository, then browse directories like Smithery and Glama that index installation commands and server capabilities.",
      },
      {
        question: "Can MCP servers read scanned PDFs?",
        answer:
          "Only if the PDF already has embedded text or the MCP server calls an OCR backend like MinerU or Marker PDF under the hood.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "how-to-connect-an-mcp-server-to-claude-code-and-cursor",
    question: "How Do You Connect an MCP Server to Claude Code and Cursor?",
    metaDescription:
      "Concise setup guide to connect stdio and HTTP MCP servers to Claude Code (`claude mcp add` / `.mcp.json`) and Cursor (`.cursor/mcp.json`).",
    pillar: "developer",
    topicTag: "MCP Setup",
    directAnswer:
      "To connect an MCP server to Claude Code, run `claude mcp add <name> -- <command>` or check a project-scoped `.mcp.json` into your repo. For Cursor, add the same server block to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global) and reload MCP tools. Use Smithery or Glama to copy verified launch commands.",
    recommendations: [
      {
        toolSlug: "claude-code",
        role: "Terminal Agent with Built-In MCP CLI",
        whyItFits:
          "Provides `claude mcp add`, `claude mcp list`, project `.mcp.json` sharing, and support for stdio and Streamable HTTP transports.",
        watchOut:
          "Project `.mcp.json` files prompt for user approval on first load for security.",
      },
      {
        toolSlug: "cursor",
        role: "AI IDE with Project & Global MCP Configs",
        whyItFits:
          "Reads `.cursor/mcp.json` automatically and exposes connected MCP tools directly inside Agent mode with live status indicators.",
        watchOut:
          "Too many enabled MCP tools across servers can hit tool-count limits or degrade tool selection accuracy.",
      },
      {
        toolSlug: "smithery",
        role: "MCP Registry & One-Line Install Generator",
        whyItFits:
          "Generates ready-to-paste client configs for Claude Code, Cursor, and Windsurf with clear environment variable templates.",
        watchOut:
          "Review the underlying GitHub repository before running third-party packages with API keys.",
      },
      {
        toolSlug: "glama",
        role: "MCP Directory with Security & License Inspection",
        whyItFits:
          "Helps audit server source code, transport type, and maintenance status before adding a server to team repos.",
        watchOut:
          "Always pin package versions in production team configs rather than using unpinned `@latest`.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Choose stdio vs. Streamable HTTP transport",
        detail:
          "Use local `stdio` (`npx`/`uvx`) for local files and Zotero; use remote Streamable HTTP/SSE for hosted SaaS APIs.",
      },
      {
        step: "2. Store secrets in env vars, never committed JSON",
        detail:
          "Reference environment variables or keep tokens in local user config (`~/.cursor/mcp.json` or Claude user scope) instead of Git.",
      },
      {
        step: "3. Verify server startup outside the agent first",
        detail:
          "Run the exact `npx` or `uvx` command in your terminal once to confirm Node/Python PATH and credentials work.",
      },
      {
        step: "4. Test one read-only tool call immediately",
        detail:
          "Ask Claude Code or Cursor to run a simple list or search call to confirm tool discovery and clean JSON output.",
      },
    ],
    faqs: [
      {
        question: "Why does my MCP server fail to start in Cursor or Claude Code?",
        answer:
          "The most common causes are missing `node`/`uvx` binaries on the GUI app's PATH, an unset API key environment variable, or a server writing debug logs to `stdout` instead of `stderr` (which corrupts stdio JSON-RPC).",
      },
      {
        question: "Can Claude Code and Cursor share the same MCP server?",
        answer:
          "Yes. Both speak the standard Model Context Protocol, so the same stdio command or remote HTTP URL works identically in both `.mcp.json` and `.cursor/mcp.json`.",
      },
      {
        question: "How do I share MCP servers with teammates safely?",
        answer:
          "Commit a project `.mcp.json` or `.cursor/mcp.json` with pinned package versions and placeholder/env-var references so teammates only supply their own tokens.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "n8n-vs-make-vs-zapier-for-ai-research-and-alert-workflows",
    question: "n8n vs Make vs Zapier: Which Is Best for AI Research and Alert Workflows?",
    metaDescription:
      "Compare n8n, Make, and Zapier for arXiv digests, LLM summarization pipelines, MCP triggers, self-hosting, and per-run automation cost.",
    pillar: "developer",
    topicTag: "Workflow Automation",
    directAnswer:
      "Choose n8n for AI research pipelines, arXiv/PubMed alert loops, and MCP integrations because self-hosting is free and cloud pricing charges per workflow execution rather than per loop step. Choose Make for low-volume visual SaaS workflows on a tight budget, and choose Zapier only when you need niche business connectors with zero technical setup.",
    recommendations: [
      {
        toolSlug: "n8n",
        role: "Best for AI Research Loops, Self-Hosting & MCP",
        whyItFits:
          "Offers native AI agent nodes, MCP Client/Server triggers, JS/Python code nodes, and free Docker self-hosting with unlimited runs.",
        watchOut:
          "Self-hosting requires maintaining a small VPS or Docker container and basic HTTPS setup.",
      },
      {
        toolSlug: "make",
        role: "Best Managed Visual Builder for Mid-Complexity Flows",
        whyItFits:
          "Starts around $9/mo for 10,000 operations with clear visual branching and easy HTTP/JSON modules for REST APIs.",
        watchOut:
          "Per-operation billing spikes quickly if you loop over dozens of papers or scrape multi-page sites daily.",
      },
      {
        toolSlug: "zapier",
        role: "Best for Turnkey Business SaaS Connectivity",
        whyItFits:
          "Largest catalog of 7,000+ pre-built SaaS integrations with the fastest setup for non-technical team members.",
        watchOut:
          "Most expensive per task for multi-step AI loops and offers no self-hosting option.",
      },
      {
        toolSlug: "firecrawl",
        role: "Clean Web-to-Markdown Step Inside Any Workflow",
        whyItFits:
          "Plugs cleanly into n8n, Make, or Zapier via API/node to turn newly discovered URLs or docs into LLM-ready Markdown.",
        watchOut:
          "Watch crawl depth limits so automated alerts do not burn monthly scrape credits unexpectedly.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Calculate loop volume before picking a billing model",
        detail:
          "If a daily arXiv alert processes 50 papers through 5 steps each, n8n counts 1 execution while Make/Zapier count ~250 operations/tasks.",
      },
      {
        step: "2. Check data privacy and self-hosting needs",
        detail:
          "Use self-hosted n8n if workflows touch unpublished lab data, internal PDFs, or local Ollama models.",
      },
      {
        step: "3. Prefer native code nodes for scholarly APIs",
        detail:
          "Parsing XML from arXiv or PubMed is far cleaner in an n8n JavaScript/Python node than chaining 10 no-code formatter steps.",
      },
      {
        step: "4. Add deduplication storage from day one",
        detail:
          "Store seen paper IDs in SQLite, Postgres, or a lightweight table so daily alerts never re-summarize the same preprint.",
      },
    ],
    faqs: [
      {
        question: "Can n8n run completely free on my own server?",
        answer:
          "Yes. n8n's Community Edition runs in Docker on any $5/mo VPS or lab machine with unlimited workflows and executions for internal use.",
      },
      {
        question: "Which tool connects best to MCP servers?",
        answer:
          "n8n has the strongest native MCP support, letting you both call external MCP servers from an AI workflow and expose your n8n workflows as an MCP server.",
      },
      {
        question: "When is Zapier still worth paying for?",
        answer:
          "When you need a rare enterprise SaaS connector that neither n8n nor Make supports natively and your monthly task volume stays under a few hundred runs.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-local-and-open-source-ai-coding-agents",
    question: "What Are the Best Local and Open-Source AI Coding Agents?",
    metaDescription:
      "Top open-source and local-model AI coding agents compared: Cline, Continue, Aider, and Codex CLI for VS Code, JetBrains, and terminal workflows.",
    pillar: "developer",
    topicTag: "Open-Source Coding Agents",
    directAnswer:
      "The best open-source AI coding agents are Cline for autonomous multi-file Plan/Act editing inside VS Code, Continue for open-source Tab autocomplete and JetBrains support, Aider for fast Git-native terminal pair programming, and Codex CLI for sandboxed terminal runs. All four support BYOK APIs and local Ollama or vLLM models.",
    recommendations: [
      {
        toolSlug: "cline",
        role: "Best Autonomous Open-Source VS Code Agent",
        whyItFits:
          "Apache-2.0 VS Code extension with human-in-the-loop file diffs, terminal execution, browser checks, MCP support, and full Ollama/BYOK flexibility.",
        watchOut:
          "Agentic loops use many tokens; local models under ~14B parameters struggle with complex tool calling.",
      },
      {
        toolSlug: "continue",
        role: "Best Open-Source Tab Autocomplete & JetBrains Support",
        whyItFits:
          "Pairs fast local fill-in-the-middle autocomplete models with chat/agent modes across VS Code, JetBrains, and CLI.",
        watchOut:
          "Requires tuning `config.yaml` to get the best split between a small autocomplete model and a larger reasoning model.",
      },
      {
        toolSlug: "aider",
        role: "Best Git-Native Terminal Coding Agent",
        whyItFits:
          "Maps your entire repository AST, applies clean diffs, and creates atomic Git commits automatically with virtually any cloud or local LLM.",
        watchOut:
          "CLI-only workflow with fewer IDE UI bells and whistles than Cline.",
      },
      {
        toolSlug: "codex-cli",
        role: "Best Sandboxed Open-Source Terminal Runner",
        whyItFits:
          "Apache-2.0 terminal agent with OS-level filesystem/network sandboxing and support for OpenAI-compatible local or cloud endpoints.",
        watchOut:
          "Tuned primarily around OpenAI reasoning models; local model performance varies widely.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Match hardware VRAM to local model expectations",
        detail:
          "7B–14B local models are great for Continue Tab autocomplete; multi-file agentic loops reliably need 32B+ quantized models or cloud BYOK APIs.",
      },
      {
        step: "2. Combine autocomplete and agent tools",
        detail:
          "Use Continue for low-latency local Tab completions alongside Cline or Aider for larger multi-file tasks.",
      },
      {
        step: "3. Insist on Git-backed diffs and checkpoints",
        detail:
          "Always work on a clean Git branch so you can revert autonomous agent edits in one command.",
      },
      {
        step: "4. Verify zero-telemetry settings for sensitive repos",
        detail:
          "Point your extension strictly to `localhost` Ollama/vLLM endpoints and disable optional telemetry for air-gapped or confidential code.",
      },
    ],
    faqs: [
      {
        question: "Can a laptop with 16 GB RAM run an autonomous coding agent completely offline?",
        answer:
          "You can run fast 7B–8B autocomplete models smoothly via Ollama + Continue, but complex multi-file agentic debugging on 16 GB RAM is slower and less reliable than 32B+ workstations or cloud BYOK APIs.",
      },
      {
        question: "Which open-source agent has the best MCP support?",
        answer:
          "Cline currently offers the smoothest built-in MCP server marketplace and one-click tool integration among open-source IDE extensions.",
      },
      {
        question: "Is Aider still relevant alongside Claude Code and Codex CLI?",
        answer:
          "Yes. Aider remains one of the fastest, most token-efficient Git-native CLI agents when you want to switch freely between DeepSeek, Qwen, Claude, Gemini, or local vLLM servers.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "firecrawl-vs-apify-for-turning-docs-into-llm-markdown",
    question: "Firecrawl vs Apify: Which Is Better for Turning Docs into LLM Markdown?",
    metaDescription:
      "A docs-to-Markdown decision guide: Firecrawl for known documentation URLs and official credit pricing, Apify for Actor-backed or anti-bot crawls, and Context7 when the library docs are already indexed.",
    pillar: "developer",
    topicTag: "Web Scraping & RAG",
    directAnswer:
      "Start with the docs themselves. If Context7 already serves that library, use it and skip the crawl. If the pages are public, fetch them with Firecrawl and keep the Markdown. If the portal blocks ordinary requests, switch to an Apify Actor. Check `/llms.txt` before spending crawl credits.",
    recommendations: [
      {
        toolSlug: "firecrawl",
        role: "Fastest Docs-to-Markdown API & MCP Server",
        whyItFits:
          "A documentation crawl can start from a sitemap or root URL, keep path filters, and return Markdown with source URLs for later chunking.",
        watchOut:
          "Official pricing bills 1 credit per basic page, and JSON format adds 4 credits per page. Check https://www.firecrawl.dev/pricing before a full-site run.",
      },
      {
        toolSlug: "apify",
        role: "Heavy-Duty Cloud Scraping & Actor Marketplace",
        whyItFits:
          "Official Apify pricing lists $5 free monthly usage, Starter at $19/month, and residential proxies from $8/GB on Free, plus Store Actors for sites a generic crawler misses.",
        watchOut:
          "More configuration overhead than Firecrawl's one-line `/scrape` API for simple docs.",
      },
      {
        toolSlug: "context7",
        role: "Zero-Scraping Shortcut for Popular Dev Libraries",
        whyItFits:
          "If you just need up-to-date docs for mainstream libraries inside Cursor or Claude Code, Context7 serves them instantly without crawling.",
        watchOut:
          "Only covers indexed public libraries, not private internal wikis or niche academic sites.",
      },
      {
        toolSlug: "playwright-mcp",
        role: "Interactive Authenticated Page Capture",
        whyItFits:
          "Handles login-gated internal portals or interactive UI states where headless static crawlers fail.",
        watchOut:
          "Slower and heavier than a dedicated Markdown crawler for 500-page doc trees.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Check if Context7 already indexes the docs",
        detail:
          "Avoid building a custom crawler if Context7 already exposes clean, versioned docs for your library via MCP.",
      },
      {
        step: "2. Use Firecrawl for clean Markdown ingestion",
        detail:
          "Point Firecrawl at the docs sitemap or root URL with path filters (`includePaths`) to avoid crawling marketing pages.",
      },
      {
        step: "3. Escalate to Apify for anti-bot or scheduled jobs",
        detail:
          "Use Apify when target sites block datacenter IPs or you need weekly scheduled diffs stored in cloud datasets.",
      },
      {
        step: "4. Chunk by Markdown headings, not fixed character windows",
        detail:
          "Preserve code fences and H2/H3 hierarchy when indexing crawled Markdown into your RAG pipeline.",
      },
    ],
    faqs: [
      {
        question: "Can I self-host Firecrawl for free?",
        answer:
          "Yes. Firecrawl's core engine is open source and runs via Docker, though advanced cloud features like managed stealth proxies live in the hosted API.",
      },
      {
        question: "Does Apify have a free tier I can use every month?",
        answer:
          "Yes. Apify's official pricing lists a Free plan with $5 of usage that renews monthly, no credit card required. Unused prepaid usage expires at the end of the billing cycle. Source: https://apify.com/pricing.",
      },
      {
        question: "Should I crawl sites that already provide `/llms.txt`?",
        answer:
          "Always check `/llms.txt` or `/llms-full.txt` first—many modern developer doc sites publish clean Markdown indexes directly, saving both scrape credits and cleanup time.",
      },
    ],
    lastVerified: "2026-12-27",
  },
  {
    slug: "how-to-give-an-ai-coding-agent-access-to-zotero-and-papers",
    question: "How Do You Give an AI Coding Agent Access to Zotero and Research PDFs?",
    metaDescription:
      "Local-first workflow to connect Claude Code or Cursor to your Zotero library and PDFs using Zotero MCP, MinerU, and Better BibTeX.",
    pillar: "developer",
    topicTag: "Research Agent Stack",
    directAnswer:
      "Connect your Zotero library to Claude Code or Cursor by installing Zotero MCP (pointing to Zotero's local API or SQLite database) and enabling Better BibTeX auto-export to your repo. For dense math-heavy PDFs, pre-convert papers to local Markdown with MinerU or Marker PDF so the agent reads clean LaTeX equations without token bloat.",
    recommendations: [
      {
        toolSlug: "zotero-mcp",
        role: "Direct Agent Bridge to Zotero Collections & Notes",
        whyItFits:
          "Exposes search, metadata lookup, annotations, and BibTeX citation keys directly to Claude Code, Cursor, or Cline via MCP.",
        watchOut:
          "Keep Zotero desktop running if your MCP server queries the local Zotero HTTP API.",
      },
      {
        toolSlug: "zotero",
        role: "Canonical Local Paper & Annotation Hub",
        whyItFits:
          "Stores your PDFs, highlights, and Better BibTeX keys locally so your agent always cites verified, non-hallucinated keys.",
        watchOut:
          "Back up your Zotero SQLite database before experimenting with write-enabled community scripts.",
      },
      {
        toolSlug: "mineru",
        role: "High-Fidelity PDF-to-Markdown Pre-Processor",
        whyItFits:
          "Converts multi-column STEM PDFs with equations and tables into clean `.md` files that coding agents can grep and read accurately.",
        watchOut:
          "Pre-convert only your active project collection to save disk space and GPU time.",
      },
      {
        toolSlug: "claude-code",
        role: "Repository-Aware Research & Implementation Agent",
        whyItFits:
          "Reads converted paper Markdown alongside your Python/LaTeX codebase to reproduce algorithms, check notation, and draft verified citations.",
        watchOut:
          "Always instruct the agent in `CLAUDE.md` to cite only keys present in `references.bib`.",
      },
      {
        toolSlug: "cursor",
        role: "Interactive IDE for Code + Paper Side-by-Side Work",
        whyItFits:
          "Lets you `@`-reference converted paper notes and call Zotero MCP tools while implementing equations or editing LaTeX.",
        watchOut:
          "Exclude large raw PDF folders in `.cursorignore` so workspace indexing stays fast.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Standardize citation keys with Better BibTeX",
        detail:
          "Auto-export your project collection from Zotero into `references.bib` inside your Git repository.",
      },
      {
        step: "2. Wire up Zotero MCP in local read-only mode first",
        detail:
          "Add Zotero MCP to `.mcp.json` or `.cursor/mcp.json` and test searching by tag, author, and DOI.",
      },
      {
        step: "3. Convert equation-heavy PDFs to Markdown locally",
        detail:
          "Run MinerU or Marker PDF on key papers into a gitignored `papers_md/` folder so the agent reads exact LaTeX formulas.",
      },
      {
        step: "4. Enforce citation grounding in project rules",
        detail:
          "Add a rule in `CLAUDE.md` or `.cursor/rules` requiring every `\\cite{}` key to match `references.bib` verbatim.",
      },
    ],
    faqs: [
      {
        question: "Does this workflow upload my private PDFs to Zotero's cloud?",
        answer:
          "No. When using local Zotero MCP and local MinerU/Marker PDF conversion, files stay on your machine (only the text chunks you ask your cloud LLM to read are sent to your chosen model provider).",
      },
      {
        question: "Why convert PDFs to Markdown instead of letting the agent read raw PDFs?",
        answer:
          "Raw PDF text extraction scrambles two-column layouts and destroys mathematical formulas. Pre-converting with MinerU preserves equations as LaTeX and cuts wasted context tokens.",
      },
      {
        question: "Can the agent automatically add papers to Zotero?",
        answer:
          "Some Zotero MCP servers support write actions via the Zotero API, though most researchers keep MCP read-only and save papers via the browser Zotero Connector to keep their library clean.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-ai-search-apis-for-rag-and-research-agents",
    question: "What Are the Best AI Search APIs for RAG and Research Agents?",
    metaDescription:
      "Compare Tavily, Exa, Semantic Scholar, and Firecrawl for grounding LLM research agents with live web, neural, and scholarly search APIs.",
    pillar: "developer",
    topicTag: "Search & RAG APIs",
    directAnswer:
      "For general web RAG and fast agent grounding, use Tavily for clean snippet extraction and answer-ready payloads. For neural/semantic discovery of papers, GitHub repos, and niche technical posts, use Exa. Pair either with the free Semantic Scholar API for peer-reviewed metadata. When search snippets are not enough, Firecrawl turns the selected pages into Markdown after that search step.",
    recommendations: [
      {
        toolSlug: "tavily",
        role: "Best All-Round Web Search API for LLM Agents",
        whyItFits:
          "Returns pre-cleaned snippets, relevance scores, and optional domain filters tuned specifically for RAG and agent tool calls.",
        watchOut:
          "Less specialized than Exa for similarity-based ('find pages like this URL') discovery.",
      },
      {
        toolSlug: "exa",
        role: "Best Neural & Research-Focused Search API",
        whyItFits:
          "Excels at semantic queries, research paper/GitHub category filters, and finding conceptually similar technical pages.",
        watchOut:
          "Keyword-exact lookups (e.g., specific error codes) sometimes perform better on hybrid or keyword modes.",
      },
      {
        toolSlug: "semantic-scholar",
        role: "Best Free API for Peer-Reviewed Literature Graphs",
        whyItFits:
          "Provides structured authors, DOIs, citation counts, abstracts, and open-access PDF links across 200M+ papers.",
        watchOut:
          "Request a free API key to avoid strict shared unauthenticated rate limits.",
      },
      {
        toolSlug: "firecrawl",
        role: "Best Full-Page Content Extractor After Search",
        whyItFits:
          "After a search step, fetches complete Markdown for the selected URLs when snippets are too short.",
        watchOut:
          "Adds extra latency—only scrape full pages when snippet context is insufficient.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Split web search from scholarly metadata search",
        detail:
          "Never rely on generic web search alone for academic citations—query Semantic Scholar for DOIs and Tavily/Exa for live web docs.",
      },
      {
        step: "2. Measure token density, not just raw result count",
        detail:
          "Prefer APIs that return clean Markdown snippets with source URLs and publish dates to keep agent context lean.",
      },
      {
        step: "3. Cache repeated queries locally",
        detail:
          "Cache search and paper metadata responses during agent development to avoid burning API credits on iterative test runs.",
      },
      {
        step: "4. Enforce source attribution in downstream prompts",
        detail:
          "Pass exact URLs and DOIs into your synthesis step and require inline links for every factual claim.",
      },
    ],
    faqs: [
      {
        question: "Do Tavily and Exa both have free tiers for prototyping?",
        answer:
          "Yes. Tavily offers 1,000 free API credits per month and Exa provides free starter credits, making it easy to benchmark both on your own evaluation queries.",
      },
      {
        question: "Which API is better for finding recent AI/ML papers and GitHub repos?",
        answer:
          "Exa's category filters (`research paper`, `github`) paired with Semantic Scholar's citation metadata is the strongest combination.",
      },
      {
        question: "Do Tavily and Exa offer MCP servers?",
        answer:
          "Yes. Both maintain official MCP servers so you can plug live web or neural search directly into Claude Code and Cursor.",
      },
      {
        question: "What should I use when a RAG pipeline needs the full page, not a search snippet?",
        answer:
          "Keep Tavily or Exa for discovery, then send the chosen URLs to Firecrawl to convert those pages into Markdown.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-ai-app-builders-for-shipping-research-demos-fast",
    question: "What Are the Best AI App Builders for Shipping Research Demos Fast?",
    metaDescription:
      "Compare Lovable, Bolt.new, Replit, and v0 for launching interactive paper companion websites, benchmark leaderboards, and Python ML demos.",
    pillar: "developer",
    topicTag: "AI App Builders",
    directAnswer:
      "To ship a research demo fast, pick Replit if you need a real Python backend (FastAPI, Streamlit, or model APIs) with instant cloud hosting; pick Lovable for polished full-stack React + Supabase portals with GitHub sync; pick Bolt.new for rapid JS WebContainer prototypes; or pick v0 for clean Next.js/shadcn UI components.",
    recommendations: [
      {
        toolSlug: "replit",
        role: "Best for Python + Web ML Demos & Instant Hosting",
        whyItFits:
          "Runs real Linux containers with Python, Postgres, secrets management, and one-click Autoscale deployment for paper companion demos.",
        watchOut:
          "Not designed for heavy local GPU training—call external inference APIs for large models.",
      },
      {
        toolSlug: "lovable",
        role: "Best for Polished Benchmark Dashboards & Auth/DB",
        whyItFits:
          "Generates clean Tailwind/shadcn interfaces wired to Supabase with clean two-way GitHub sync for later editing in Cursor.",
        watchOut:
          "Frontend/Supabase focused; pair with an external Python endpoint if you need SciPy or PyTorch.",
      },
      {
        toolSlug: "bolt-new",
        role: "Best for Instant Client-Side JS/TS Prototypes",
        whyItFits:
          "Boots a full browser WebContainer with npm packages (Plotly, KaTeX, Three.js) in seconds for interactive visual explainers.",
        watchOut:
          "WebContainers cannot run native Python C-extensions.",
      },
      {
        toolSlug: "v0",
        role: "Best for Next.js / Vercel Research Project Pages",
        whyItFits:
          "Produces crisp, production-ready React + shadcn/ui components and deploys straight to Vercel with minimal boilerplate.",
        watchOut:
          "Best used for frontend UI generation rather than complex backend orchestration.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Decide if your demo needs a Python backend",
        detail:
          "If yes, start in Replit (or host FastAPI separately); if static or JS-only, use Lovable, Bolt.new, or v0.",
      },
      {
        step: "2. Prioritize GitHub export from day one",
        detail:
          "Ensure you can sync the generated code to a standard GitHub repository so your lab owns the artifact permanently.",
      },
      {
        step: "3. Generate 80% in the builder, polish 20% in an IDE",
        detail:
          "Stop burning app-builder chat credits on tricky state bugs—pull the repo into Cursor or Claude Code for final fixes.",
      },
      {
        step: "4. Protect API keys on the server side",
        detail:
          "Never embed LLM or search API keys in client-side Vite/React bundles; route requests through server functions or Replit secrets.",
      },
    ],
    faqs: [
      {
        question: "Which app builder is best for a conference paper project page with interactive plots?",
        answer:
          "v0 or Bolt.new are fastest for static/interactive React pages deployed free on Vercel or Netlify, with full KaTeX equation support.",
      },
      {
        question: "Can I host a live RAG or agent demo with rate limiting?",
        answer:
          "Yes—Replit or Lovable + Supabase Edge Functions let you hide API keys server-side and add per-IP or login rate limits so conference traffic does not drain your API budget.",
      },
      {
        question: "How much does it cost to keep a research demo online after publication?",
        answer:
          "Static React/Next.js demos exported from v0, Lovable, or Bolt.new typically host for $0/mo on Vercel or GitHub Pages; always-on Python backends on Replit scale by compute usage.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "how-to-build-a-custom-mcp-server-in-python-or-typescript",
    question: "How Do You Build a Custom MCP Server in Python or TypeScript?",
    metaDescription:
      "Step-by-step guide to building and testing a custom Model Context Protocol (MCP) server using FastMCP in Python or the TypeScript SDK, plus Claude Code verification.",
    pillar: "developer",
    topicTag: "Building MCP Servers",
    directAnswer:
      "The fastest way to build a custom MCP server in Python is with FastMCP, decorating typed Python functions with `@mcp.tool()` and running over stdio or Streamable HTTP. In TypeScript, use the official `@modelcontextprotocol/sdk` with Zod schemas. Test locally with `claude mcp add` or Cursor's `.cursor/mcp.json`, logging strictly to `stderr`.",
    recommendations: [
      {
        toolSlug: "fastmcp",
        role: "Fastest Python Framework for Custom MCP Servers",
        whyItFits:
          "Turns type-annotated Python functions into MCP tools, resources, and prompts with minimal boilerplate—ideal for wrapping scientific Python libraries.",
        watchOut:
          "Never use bare `print()` to `stdout` in stdio mode, as it corrupts the JSON-RPC stream (log to `stderr` instead).",
      },
      {
        toolSlug: "mcp-reference-servers",
        role: "Canonical TypeScript & Python Reference Patterns",
        whyItFits:
          "Provides battle-tested examples of input validation, error handling, pagination, and secure path scoping in both TypeScript and Python.",
        watchOut:
          "Check the latest SDK version for Streamable HTTP conventions rather than copying deprecated SSE snippets.",
      },
      {
        toolSlug: "claude-code",
        role: "Fastest Local Test Harness & Co-Developer",
        whyItFits:
          "Can both write your FastMCP/TS server and immediately test it end-to-end via `claude mcp add`.",
        watchOut:
          "Restart or reconnect the MCP server after changing tool schemas so the client refreshes tool definitions.",
      },
      {
        toolSlug: "replit",
        role: "Zero-DevOps Hosting for Remote HTTP MCP Servers",
        whyItFits:
          "Lets you deploy a Streamable HTTP MCP server with HTTPS and secrets management in minutes if teammates need remote access.",
        watchOut:
          "Add bearer-token or OAuth authentication before exposing any write-capable MCP endpoint publicly.",
      },
    ],
    selectionRubric: [
      {
        step: "1. Design small, outcome-oriented tools",
        detail:
          "Expose 3–6 crisp, well-typed tools (e.g., `search_bib`, `verify_doi`) rather than mirroring 40 low-level REST endpoints.",
      },
      {
        step: "2. Write clear docstrings and strict parameter schemas",
        detail:
          "LLMs decide when and how to call your tool entirely from its name, description, and Pydantic/Zod schema.",
      },
      {
        step: "3. Return concise, structured errors and bounded payloads",
        detail:
          "Truncate or paginate large outputs and return actionable error messages so the agent can self-correct without overflowing context.",
      },
      {
        step: "4. Keep stdio stdout clean and test in a real client",
        detail:
          "Route all diagnostics to `stderr`, then verify tool discovery and execution in Claude Code or Cursor.",
      },
    ],
    faqs: [
      {
        question: "Should I build my custom MCP server in Python or TypeScript?",
        answer:
          "Use Python with FastMCP if your server wraps scientific libraries, PDF parsers, SQLite/Zotero, or ML tools; use TypeScript if you are shipping an `npx`-installable developer tool or integrating with Node/web SDKs.",
      },
      {
        question: "Why does my custom stdio MCP server hang or disconnect immediately?",
        answer:
          "Nine times out of ten, a library or `print()` statement wrote non-JSON text to `stdout`. Redirect all logging to `stderr`.",
      },
      {
        question: "How do I authenticate a remote HTTP MCP server?",
        answer:
          "Use standard HTTPS with OAuth 2.1 (supported by the MCP spec) or scoped bearer tokens passed via client headers—never leave a remote MCP server unauthenticated.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "best-workflow-to-export-ai-latex-equations-cleanly",
    question: "What Is the Best Workflow to Export AI-Generated LaTeX Equations Cleanly?",
    metaDescription:
      "End-to-end workflow to turn AI-assisted derivations and Markdown math into error-free LaTeX equations using Pandoc, Mathpix, LaTeX Workshop, and Overleaf.",
    pillar: "stem",
    topicTag: "LaTeX Equations",
    directAnswer:
      "To export AI-generated LaTeX equations cleanly without broken delimiters, prompt the model to output standard `\\begin{align}` and `$...$` blocks with no custom macros, convert full Markdown drafts via Pandoc, verify visual rendering in VS Code LaTeX Workshop or Overleaf, and use Mathpix to digitize any handwritten corrections.",
    recommendations: [
      {
        toolSlug: "pandoc",
        role: "Clean Markdown-to-LaTeX Delimiter Converter",
        whyItFits:
          "Reliably converts AI chat Markdown (`$...$`, `$$...$$`, headings, tables) into valid `.tex` or `.docx` (with native Word OMML equations).",
        watchOut:
          "LLMs sometimes emit `\\(...\\)` or `\\[...\\]` mixed with `$`; enable Pandoc's `tex_math_single_backslash` extension when needed.",
      },
      {
        toolSlug: "latex-workshop",
        role: "Instant Local Equation Preview & Error Linting",
        whyItFits:
          "Renders inline math hover previews right inside VS Code and catches undefined control sequences immediately on save.",
        watchOut:
          "Requires a local TeX distribution (TinyTeX or TeX Live).",
      },
      {
        toolSlug: "overleaf",
        role: "Final Venue-Template Compilation Check",
        whyItFits:
          "Confirms your exported equations fit two-column widths cleanly without overfull `\\hbox` overflows in IEEE or ACM templates.",
        watchOut:
          "Long single-line AI derivations often overflow two-column layouts and must be split using `align` or `multline`.",
      },
      {
        toolSlug: "mathpix",
        role: "Fast Fix for Complex Visual or Handwritten Math",
        whyItFits:
          "Converts screenshots of rendered equations, textbook formulas, or whiteboard sketches into clean LaTeX or Word-compatible MathML.",
        watchOut:
          "Check exported macro packages (`\\mathbb`, `\\bm`, `\\operatorname`) against your manuscript preamble.",
      },
      {
        toolSlug: "texclip",
        role: "Maker Tool · AI Chat to Word, LaTeX & Obsidian Export",
        whyItFits:
          "TeXClip, a LabBench ecosystem maker tool, converts ChatGPT, Claude, and Perplexity equations and Markdown tables into native Word .docx, publication .tex with booktabs, and Obsidian Markdown, locally in the browser.",
        watchOut:
          "Free tier is single-message copy. Full-thread export is the $15 lifetime Pro license. It does not verify citations.",
      }
    ],
    selectionRubric: [
      {
        step: "1. Constrain the LLM output format upfront",
        detail:
          "Instruct the model to use standard `amsmath`/`amssymb` only, `\\begin{align}` for multi-line math, and zero Unicode math symbols (`×`, `≤`, `α`) inside math mode.",
      },
      {
        step: "2. Convert through Pandoc instead of manual copy-paste",
        detail:
          "Save Markdown output to `.md` and run `pandoc input.md -o output.tex` (or `.docx` for Word collaborators) to preserve formatting cleanly.",
      },
      {
        step: "3. Audit mathematical correctness independently",
        detail:
          "Check signs, summation bounds, matrix dimensions, and edge cases by hand or with a quick SymPy script—clean typesetting does not guarantee valid math.",
      },
      {
        step: "4. Test line wrapping in your target column width",
        detail:
          "Compile inside your actual single- or two-column journal template in Overleaf or LaTeX Workshop to fix equation overflows.",
      },
    ],
    faqs: [
      {
        question: "Why do equations copied from ChatGPT or Claude fail to compile in Overleaf?",
        answer:
          "Chat UIs often output raw Unicode Greek letters (`α`, `∈`), non-standard `\\[ ... \\]` spacing, or unescaped `%` and `_` characters outside math mode. Converting via Pandoc or prompting for strict `amsmath` eliminates these errors.",
      },
      {
        question: "How do I get AI LaTeX equations into Microsoft Word cleanly?",
        answer:
          "Run `pandoc draft.md -o draft.docx`—Pandoc automatically translates LaTeX math into native editable Microsoft Word Equation objects (OMML).",
      },
      {
        question: "What is the best LaTeX environment for multi-line derivations?",
        answer:
          "Use `\\begin{align}` (or `align*` for unnumbered steps) from the `amsmath` package instead of the deprecated `eqnarray` environment, which produces uneven spacing.",
      },
    ],
    lastVerified: "2026-12-26",
  },
];

export const ANSWERS: AnswerPage[] = [...BASE_ANSWERS, ...ANSWERS_WAVE3B];
