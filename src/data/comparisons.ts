import type { ComparisonPage } from "@/types/directory";
import { COMPARISONS_WAVE3B } from "./comparisons-wave3b";

const BASE_COMPARISONS: ComparisonPage[] = [
  {
    slug: "elicit-vs-consensus",
    title: "Elicit vs Consensus: Which AI Literature Review Tool Is Better for STEM?",
    metaDescription:
      "Side-by-side comparison of Elicit and Consensus on systematic extraction, citation grounding, free tiers, pricing, and STEM literature review workflows.",
    pillar: "stem",
    toolASlug: "elicit",
    toolBSlug: "consensus",
    summary:
      "Elicit excels at structured multi-paper data extraction tables for systematic reviews, while Consensus is faster for evidence synthesis and directional yes/no research questions.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Plus from ~$12/mo; Pro from ~$49/mo",
        toolBValue: "Premium from ~$11.99/mo (annual); Deep plans higher",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Limited monthly credits for search and table extraction",
        toolBValue: "Unlimited basic searches; limited Pro analyses and Consensus Meter",
      },
      {
        dimension: "Deployment",
        toolAValue: "Cloud web app (Semantic Scholar + OpenAlex + PDF upload)",
        toolBValue: "Cloud web app (Semantic Scholar + PubMed indexed corpus)",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "No native LaTeX editor; BibTeX/CSV export supported",
        toolBValue: "No native LaTeX editor; BibTeX/RIS citation export",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "High — quotes exact passages per extracted table cell",
        toolBValue: "High — grounds every claim in peer-reviewed paper links",
      },
      {
        dimension: "MCP Support",
        toolAValue: "No official MCP server",
        toolBValue: "No official MCP server (GPT/API integrations only)",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Structured screening and extracting methods/metrics across 20–500 PDFs",
        toolBValue: "Rapidly checking scientific consensus on empirical claims",
      },
    ],
    chooseAIf: [
      "You are running a scoping or systematic review and need custom extraction columns (sample size, dataset, p-values, limitations) exported to CSV or BibTeX.",
      "You need to upload your own folder of local PDFs and extract structured fields with inline quote provenance.",
      "Your workflow prioritizes reproducible screening criteria over quick one-shot summaries.",
    ],
    chooseBIf: [
      "You want fast answers to empirical questions (e.g., whether an intervention works) with a visual Consensus Meter across studies.",
      "You value study-design filters (RCT, meta-analysis, observational) and journal-quality indicators right in search results.",
      "You need a generous free tier for everyday paper discovery before committing to a paid plan.",
    ],
    verdict:
      "Choose Elicit for deep, tabular extraction across dozens of papers and uploaded PDFs; choose Consensus for rapid, evidence-weighted discovery when you need to gauge what the peer-reviewed literature agrees on.",
    faqs: [
      {
        question: "Do Elicit and Consensus hallucinate fake citations?",
        answer:
          "Both tools search real bibliographic indexes (such as Semantic Scholar and PubMed) rather than generating citations from memory. You should still verify exact quantitative quotes against the source PDF before citing in a manuscript.",
      },
      {
        question: "Which tool is better for a PRISMA-style systematic review?",
        answer:
          "Elicit is the stronger fit because its screening workflows and structured extraction tables let you audit inclusion criteria and export clean CSVs alongside BibTeX references.",
      },
      {
        question: "Can I use Elicit and Consensus together?",
        answer:
          "Yes. Many researchers use Consensus first to map high-level empirical agreement and locate key papers, then import those DOIs or PDFs into Elicit for detailed variable extraction.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "scite-vs-elicit",
    title: "Scite vs Elicit: Smart Citation Verification vs Structured Extraction",
    metaDescription:
      "Compare Scite and Elicit on supporting vs contrasting citation context, systematic extraction tables, pricing, and STEM verification workflows.",
    pillar: "stem",
    toolASlug: "scite",
    toolBSlug: "elicit",
    summary:
      "Scite uniquely classifies whether later papers support, mention, or contrast a citation, whereas Elicit focuses on extracting structured study attributes across paper sets.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Individual plans from ~$12–$20/mo (annual/monthly)",
        toolBValue: "Plus from ~$12/mo; Pro from ~$49/mo",
      },
      {
        dimension: "Free Tier",
        toolAValue: "7-day trial; limited free citation badge lookups via extension",
        toolBValue: "Free tier with monthly credits for search and extraction",
      },
      {
        dimension: "Deployment",
        toolAValue: "Cloud web app + browser extension + Zotero/Word plugins",
        toolBValue: "Cloud web app with PDF upload and CSV/BibTeX export",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "No native LaTeX editor; BibTeX export and reference checks",
        toolBValue: "No native LaTeX editor; BibTeX/RIS export",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Best-in-class — classifies supporting, contrasting, and retracted cites",
        toolBValue: "Strong — links extracted cells to verbatim PDF passages",
      },
      {
        dimension: "MCP Support",
        toolAValue: "No official MCP server",
        toolBValue: "No official MCP server",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Auditing reference lists for contrasting evidence and retractions",
        toolBValue: "Building evidence matrices across dozens of primary studies",
      },
    ],
    chooseAIf: [
      "You need to verify whether a landmark paper you plan to cite has been replicated, contradicted, or retracted by later work.",
      "You want a Reference Check report on a draft manuscript before journal submission.",
      "You rely on browser badges and Zotero integration to see citation sentiment while reading.",
    ],
    chooseBIf: [
      "You need structured tables comparing methods, benchmarks, datasets, and outcomes across many papers.",
      "You want to upload private or paywalled PDFs and run custom extraction prompts across all of them at once.",
      "You prefer a permanent free credit allowance rather than a time-limited trial.",
    ],
    verdict:
      "Use Scite when citation credibility, contrasting evidence, and retraction screening are paramount; use Elicit when your bottleneck is reading and extracting structured data from large batches of papers.",
    faqs: [
      {
        question: "Does Scite catch retracted papers automatically?",
        answer:
          "Yes. Scite flags retracted articles and editorial notices inside search results, browser badges, and its Reference Check upload tool.",
      },
      {
        question: "Can Elicit show whether a paper was contradicted by later studies?",
        answer:
          "Not natively as a citation-graph metric. Elicit summarizes and extracts text from the papers you select, whereas Scite indexes over a billion citation statements specifically for supporting vs. contrasting context.",
      },
      {
        question: "Which tool integrates better with Zotero?",
        answer:
          "Scite offers a dedicated Zotero plugin that adds supporting, mentioning, and contrasting citation counts directly into your Zotero library columns.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "jenni-ai-vs-paperpal",
    title: "Jenni AI vs Paperpal: Academic Drafting Copilot vs Manuscript Polishing",
    metaDescription:
      "Compare Jenni AI and Paperpal for STEM academic writing, LaTeX handling, inline citations, grammar editing, and journal readiness checks.",
    pillar: "stem",
    toolASlug: "jenni-ai",
    toolBSlug: "paperpal",
    summary:
      "Jenni AI is built as an interactive drafting workspace with autocomplete and PDF chat, while Paperpal specializes in academic language polishing, Word/Overleaf workflows, and submission pre-checks.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Unlimited plan from ~$12/mo (annual) or ~$20/mo",
        toolBValue: "Prime from ~$11.50/mo (annual) or ~$25/mo",
      },
      {
        dimension: "Free Tier",
        toolAValue: "200 AI words/day, limited PDF uploads and autocomplete",
        toolBValue: "Limited daily language suggestions and rewrites",
      },
      {
        dimension: "Deployment",
        toolAValue: "Cloud web editor (exports .tex, .docx, .bib)",
        toolBValue: "Cloud web editor + MS Word add-in + Overleaf browser extension",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Basic LaTeX export and inline math rendering",
        toolBValue: "Good — preserves LaTeX commands in Overleaf extension",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Moderate — suggests citations from indexed papers; verify manually",
        toolBValue: "Moderate — citation search plus submission consistency checks",
      },
      {
        dimension: "MCP Support",
        toolAValue: "No MCP support",
        toolBValue: "No MCP support",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Overcoming blank-page friction on outlines and early literature drafts",
        toolBValue: "Polishing ESL/STEM manuscripts in Word or Overleaf before submission",
      },
    ],
    chooseAIf: [
      "You want line-by-line AI autocomplete to draft early outlines, literature summaries, or grant sections from your uploaded PDFs.",
      "You prefer a clean, Notion-like cloud writing workspace with built-in BibTeX export.",
      "You want integrated chat over your reference library while drafting.",
    ],
    chooseBIf: [
      "You already write your own technical prose and need publication-grade academic grammar, clarity, and tone editing.",
      "You work inside Microsoft Word or Overleaf and want in-place edits that respect equations and macros.",
      "You want automated journal submission readiness checks (structure, disclosures, figure/table callouts).",
    ],
    verdict:
      "Pick Paperpal if you are polishing a serious STEM manuscript in Word or Overleaf and want strict academic language editing without altering technical meaning; pick Jenni AI if you want an interactive drafting assistant for early outlines.",
    faqs: [
      {
        question: "Is Paperpal safer than Jenni AI for journal AI-disclosure policies?",
        answer:
          "Yes for copy-editing workflows. Most STEM publishers allow AI-assisted language polishing (Paperpal's core strength) with a standard disclosure, whereas generating substantive scientific prose via autocomplete requires stricter oversight.",
      },
      {
        question: "Does Jenni AI preserve complex LaTeX macros?",
        answer:
          "Jenni AI exports clean LaTeX for standard sections and equations, but it is not a full LaTeX IDE. Heavy macro packages and custom journal templates are better edited directly in Overleaf with Paperpal or Writefull.",
      },
      {
        question: "Can either tool replace a BibTeX verification step?",
        answer:
          "No. Always validate final `.bib` entries against Crossref, DOI metadata, or a dedicated BibTeX checker before submitting.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "writefull-vs-paperpal",
    title: "Writefull vs Paperpal: Best AI Copy-Editor for Overleaf and STEM Papers",
    metaDescription:
      "Head-to-head test of Writefull and Paperpal for Overleaf LaTeX editing, Word add-ins, technical phrasing accuracy, and academic pricing.",
    pillar: "stem",
    toolASlug: "writefull",
    toolBSlug: "paperpal",
    summary:
      "Both tools target academic copy-editing rather than generic blogging, with Writefull leading on native Overleaf ergonomics and Paperpal offering deeper rewriting and submission checks.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "From ~$6–$15/mo depending on billing cycle; institutional licenses",
        toolBValue: "Prime from ~$11.50/mo (annual) or ~$25/mo",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Limited daily language checks and title/abstract generators",
        toolBValue: "Limited daily grammar and rewrite suggestions",
      },
      {
        dimension: "Deployment",
        toolAValue: "Overleaf native integration, Word add-in, web app",
        toolBValue: "Web editor, MS Word add-in, Overleaf browser extension",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Excellent — native Overleaf integration ignores LaTeX syntax cleanly",
        toolBValue: "Strong — Overleaf extension handles standard LaTeX environments",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "No citation verification; strictly language and phrasing",
        toolBValue: "Basic citation search and reference consistency checks",
      },
      {
        dimension: "MCP Support",
        toolAValue: "No MCP support",
        toolBValue: "No MCP support",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Fast, low-friction STEM copy-editing directly inside Overleaf",
        toolBValue: "Comprehensive Word/web manuscript editing, translation, and pre-submission checks",
      },
    ],
    chooseAIf: [
      "Your entire manuscript lives in Overleaf and you want seamless native integration that never mangles math mode or custom commands.",
      "You prefer conservative, scientific-corpus edits plus phrase-bank lookups over aggressive paragraph rewriting.",
      "Your university already provides an institutional Writefull license.",
    ],
    chooseBIf: [
      "You primarily write in Microsoft Word and want deeper structural rewrites, academic translation, and plagiarism/readiness checks in one suite.",
      "You need help trimming word counts for strict journal abstract or section limits.",
      "You want an all-in-one pre-submission checklist alongside grammar edits.",
    ],
    verdict:
      "Choose Writefull if you live in Overleaf and want restrained, LaTeX-safe scientific copy-editing; choose Paperpal if you write in Word or want broader rewriting, translation, and journal readiness checks.",
    faqs: [
      {
        question: "Which tool is less likely to break LaTeX equations or citation keys?",
        answer:
          "Writefull has the slight edge because of its deep, long-standing Overleaf integration designed specifically to skip LaTeX commands, math delimiters, and `\\cite{}` keys.",
      },
      {
        question: "Are Writefull and Paperpal trained on academic literature?",
        answer:
          "Yes. Both platforms train and tune their language models on published scientific manuscripts rather than general web prose, reducing awkward casual phrasing.",
      },
      {
        question: "Do either of these tools check for plagiarism?",
        answer:
          "Paperpal Prime includes a built-in plagiarism check (with monthly word allowances), whereas Writefull focuses strictly on language feedback and academic phrasing.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "jenni-ai-vs-writefull",
    title: "Jenni AI vs Writefull: Drafting Assistant vs LaTeX-Native Copy-Editor",
    metaDescription:
      "Compare Jenni AI and Writefull for STEM papers: generative drafting and citation autocomplete vs disciplined Overleaf grammar and phrasing feedback.",
    pillar: "stem",
    toolASlug: "jenni-ai",
    toolBSlug: "writefull",
    summary:
      "Jenni AI helps you generate and expand prose from scratch in its own web editor, while Writefull stays inside Overleaf and Word to tighten prose you have already written.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Unlimited from ~$12/mo (annual) or ~$20/mo",
        toolBValue: "From ~$6–$15/mo; widely licensed by universities",
      },
      {
        dimension: "Free Tier",
        toolAValue: "200 AI words/day in cloud workspace",
        toolBValue: "Limited daily edits and free academic widgets",
      },
      {
        dimension: "Deployment",
        toolAValue: "Cloud web editor",
        toolBValue: "Native Overleaf integration, MS Word add-in, web app",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Export to `.tex` only; not a LaTeX IDE",
        toolBValue: "Native Overleaf integration with full LaTeX syntax awareness",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Inline citation suggestions (manual verification required)",
        toolBValue: "None (language editing only)",
      },
      {
        dimension: "MCP Support",
        toolAValue: "No MCP support",
        toolBValue: "No MCP support",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Drafting early outlines and literature review paragraphs",
        toolBValue: "Final-pass scientific copy-editing inside Overleaf or Word",
      },
    ],
    chooseAIf: [
      "You want AI autocomplete to help structure and draft initial text from uploaded reference PDFs.",
      "You need a standalone cloud editor with built-in citation formatting and library chat.",
      "You are writing early-stage essays, proposals, or literature notes rather than final camera-ready LaTeX.",
    ],
    chooseBIf: [
      "You author your own technical drafts in Overleaf or Word and want accurate, conservative STEM copy-editing.",
      "You need a tool that respects strict journal policies on AI-assisted editing rather than text generation.",
      "You want lower cost or institutional single sign-on access.",
    ],
    verdict:
      "Writefull is the clear winner for camera-ready STEM papers in Overleaf and Word; Jenni AI is only preferable if you specifically want an interactive drafting copilot for early outlines.",
    faqs: [
      {
        question: "Can Writefull write paragraphs for me like Jenni AI?",
        answer:
          "Writefull offers limited abstract and title generation widgets, but it is intentionally designed for copy-editing and paraphrasing existing drafts rather than open-ended text generation.",
      },
      {
        question: "Does Jenni AI work inside Overleaf?",
        answer:
          "No. Jenni AI runs in its own web editor and exports `.tex` files, whereas Writefull runs directly inside Overleaf's editor sidebar.",
      },
      {
        question: "Which tool is better for non-native English STEM researchers?",
        answer:
          "Writefull is generally safer for final manuscripts because it fixes grammar, prepositions, and academic idioms without inventing scientific claims.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "overleaf-vs-typst",
    title: "Overleaf vs Typst: Cloud LaTeX Standard vs Instant Modern Typesetting",
    metaDescription:
      "Compare Overleaf and Typst on compile speed, IEEE/NeurIPS template compatibility, collaboration, local CLI workflows, and pricing.",
    pillar: "stem",
    toolASlug: "overleaf",
    toolBSlug: "typst",
    summary:
      "Overleaf remains mandatory when journals require `.tex` source uploads, while Typst delivers millisecond compilation, clean scripting syntax, and a fast open-source local CLI.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Standard ~$199/yr, Pro ~$399/yr; institutional plans common",
        toolBValue: "Open-source CLI free; Typst Pro cloud from ~$8/mo",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Free plan with 1 collaborator and tighter compile timeouts",
        toolBValue: "Unlimited local open-source CLI; generous cloud free tier",
      },
      {
        dimension: "Deployment",
        toolAValue: "Cloud web IDE (self-hosted Community Edition available)",
        toolBValue: "Hybrid — open-source Rust CLI (local) + collaborative web app",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Native full TeX Live (pdfLaTeX, XeLaTeX, LuaLaTeX)",
        toolBValue: "Uses Typst markup, not LaTeX (community converters exist)",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Native BibTeX/BibLaTeX; Zotero & Mendeley sync on paid tiers",
        toolBValue: "Native BibTeX and Hayagriva YAML bibliography support",
      },
      {
        dimension: "MCP Support",
        toolAValue: "No official MCP server (Git bridge enables local agent edits)",
        toolBValue: "Local CLI works cleanly with coding agents and filesystem MCPs",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Multi-author journal/conference papers requiring official `.tex` templates",
        toolBValue: "Technical reports, theses, slides, and PDF-only submissions with instant preview",
      },
    ],
    chooseAIf: [
      "Your target venue (IEEE, ACM, Springer, Elsevier, arXiv source upload) requires official LaTeX `.cls` templates and `.tex` submission.",
      "Your co-authors already know LaTeX and expect Google-Docs-style track changes and comments in the browser.",
      "Your university provides an Overleaf Professional license with Git sync and long compile timeouts.",
    ],
    chooseBIf: [
      "You only need to submit a PDF (e.g., NeurIPS/ICML review PDFs, theses, lab reports, CVs) and want instant incremental compilation.",
      "You want programmable layouts, clean error messages, and a single self-contained local binary instead of a multi-gigabyte TeX Live install.",
      "You pair your writing with local Git and AI coding agents like Claude Code or Cursor.",
    ],
    verdict:
      "Stick with Overleaf whenever a publisher or arXiv requires `.tex` source files; adopt Typst for theses, technical reports, slides, and PDF-only submissions where millisecond compile times and clean syntax save hours.",
    faqs: [
      {
        question: "Does arXiv accept Typst source submissions?",
        answer:
          "Not natively as a primary TeX engine. You can submit compiled PDFs only when arXiv rules allow, or convert/author in LaTeX when `.tex` source is required.",
      },
      {
        question: "Can Typst read my existing BibTeX `.bib` files?",
        answer:
          "Yes. Typst has built-in support for standard `.bib` files as well as its own Hayagriva YAML format, with CSL citation styles out of the box.",
      },
      {
        question: "Why does Overleaf time out on large papers?",
        answer:
          "Overleaf's free tier enforces strict per-compile time limits, which heavy TikZ diagrams or large bibliographies can exceed. Upgrading, externalizing TikZ, or compiling locally avoids timeouts.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "zotero-vs-paperpile",
    title: "Zotero vs Paperpile: Open-Source Local Library vs Google-Native Reference Manager",
    metaDescription:
      "Compare Zotero and Paperpile on BibTeX sync, Overleaf integration, Google Docs workflow, local storage, MCP ecosystems, and pricing.",
    pillar: "stem",
    toolASlug: "zotero",
    toolBSlug: "paperpile",
    summary:
      "Zotero is the unbeatable open-source hub for local PDF ownership, Better BibTeX, and MCP agent workflows, while Paperpile wins on frictionless Google Docs and Chrome-based collaboration.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Free & open source; cloud storage from $20/yr (2 GB) to $120/yr (unlimited)",
        toolBValue: "Academic from ~$2.99/mo; Business from ~$9.99/mo",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Unlimited local library + 300 MB free cloud sync",
        toolBValue: "30-day free trial only (no permanent free tier)",
      },
      {
        dimension: "Deployment",
        toolAValue: "Local desktop app (Win/Mac/Linux) + iOS/Android + optional cloud/WebDAV",
        toolBValue: "Cloud-first web app (Chrome/edge) + desktop & mobile apps (Google Drive storage)",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Best-in-class via Better BibTeX auto-export + Overleaf sync",
        toolBValue: "Good — live BibTeX export URLs and Overleaf integration",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Built-in Retraction Watch alerts + Scite/DOI plugins",
        toolBValue: "Automatic metadata lookup via DOI/arXiv/PubMed",
      },
      {
        dimension: "MCP Support",
        toolAValue: "Strong — community Zotero MCP servers expose local SQLite/API to agents",
        toolBValue: "No official MCP server",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "LaTeX/Overleaf power users, Linux labs, and AI agent paper libraries",
        toolBValue: "Google Docs co-authoring and teams living inside Google Workspace",
      },
    ],
    chooseAIf: [
      "You want full local ownership of your PDFs and database with zero subscription lock-in.",
      "You write in LaTeX and rely on Better BibTeX for deterministic citation keys and auto-synced `.bib` files.",
      "You want built-in Retraction Watch alerts and MCP integration with Claude Code or Cursor.",
    ],
    chooseBIf: [
      "Your lab collaborates heavily in Google Docs and wants the smoothest in-browser citation workflow available.",
      "You prefer storing PDFs directly in your existing Google Drive without managing WebDAV or local sync.",
      "You want a clean, opinionated UI out of the box without installing community plugins.",
    ],
    verdict:
      "Choose Zotero for almost all STEM LaTeX, local-first, and AI-connected research workflows; choose Paperpile if your team lives in Google Docs and values zero-config simplicity over open-source extensibility.",
    faqs: [
      {
        question: "Can Zotero sync PDFs without paying for Zotero Storage?",
        answer:
          "Yes. Zotero supports third-party WebDAV servers or linked-file setups (e.g., via Syncthing or cloud folders), keeping your entire library free.",
      },
      {
        question: "Does Paperpile work with Overleaf?",
        answer:
          "Yes. Paperpile generates a live BibTeX URL that Overleaf can link to, though Zotero with Better BibTeX gives finer control over citation key formatting.",
      },
      {
        question: "Can I migrate from Paperpile to Zotero later?",
        answer:
          "Yes. Paperpile exports standard RIS and BibTeX files along with PDFs from Google Drive, which import cleanly into Zotero.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "zotero-vs-mendeley",
    title: "Zotero vs Mendeley: Why Most STEM Labs Choose Zotero in 2026",
    metaDescription:
      "Compare Zotero and Mendeley on open-source portability, Better BibTeX, PDF annotation, plugin ecosystem, privacy, and Elsevier lock-in.",
    pillar: "stem",
    toolASlug: "zotero",
    toolBSlug: "mendeley",
    summary:
      "Zotero offers an open local database, thriving plugin ecosystem, and native Retraction Watch alerts, whereas Mendeley ties your library to Elsevier's cloud-first architecture with limited extensibility.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Free & open source; optional sync from $20/yr",
        toolBValue: "Free base account; extra cloud storage from ~$4.99/mo",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Unlimited local library + 300 MB cloud sync",
        toolBValue: "2 GB personal cloud storage included free",
      },
      {
        dimension: "Deployment",
        toolAValue: "Local-first desktop (Win/Mac/Linux) + mobile + web",
        toolBValue: "Cloud-synced Reference Manager (Electron desktop + web)",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Excellent — Better BibTeX auto-export and clean citation keys",
        toolBValue: "Basic — manual BibTeX export; weaker key customization",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Automatic Retraction Watch flags + plugin ecosystem",
        toolBValue: "Basic DOI/Scopus metadata resolution",
      },
      {
        dimension: "MCP Support",
        toolAValue: "Strong — local API and community Zotero MCP servers",
        toolBValue: "No official MCP server",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Long-term personal and lab libraries, LaTeX, and plugin automation",
        toolBValue: "Researchers already standardized on Elsevier/Scopus institutional tools",
      },
    ],
    chooseAIf: [
      "You want an open-source, local-first database you can back up, script, and connect to Better BibTeX, Obsidian, or MCP servers.",
      "You rely on automatic Retraction Watch notifications and plugins like Scite or Zotero Actions & Tags.",
      "You want a fast native reader with portable annotations and no vendor lock-in.",
    ],
    chooseBIf: [
      "Your institution or lab mandates Mendeley groups and provides Elsevier institutional storage upgrades.",
      "You want 2 GB of free cloud PDF storage out of the box without configuring WebDAV.",
      "You mainly cite inside Microsoft Word using Mendeley Cite and do not need LaTeX automation.",
    ],
    verdict:
      "Zotero decisively beats Mendeley for STEM researchers due to Better BibTeX, local data ownership, Retraction Watch integration, and an active plugin and MCP ecosystem. Use Mendeley only if an existing collaborator group requires it.",
    faqs: [
      {
        question: "Can Zotero import my existing Mendeley library?",
        answer:
          "Yes. Zotero includes a built-in Mendeley online importer that pulls your collections, PDFs, and annotations directly from your Mendeley account.",
      },
      {
        question: "Does Mendeley still auto-sync a local `.bib` file for LaTeX?",
        answer:
          "Mendeley's modern Reference Manager removed the legacy Desktop auto-sync `.bib` workflow, making Zotero + Better BibTeX much more reliable for LaTeX users.",
      },
      {
        question: "Which tool has better Linux support?",
        answer:
          "Zotero has first-class Linux support with native packages and Flatpak, plus full compatibility with local LaTeX editors and CLI scripts.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "research-rabbit-vs-connected-papers",
    title: "ResearchRabbit vs Connected Papers: Iterative Citation Discovery vs Single-Seed Graphs",
    metaDescription:
      "Compare ResearchRabbit and Connected Papers for finding related papers from seed articles, Zotero sync, pricing, and literature mapping.",
    pillar: "stem",
    toolASlug: "research-rabbit",
    toolBSlug: "connected-papers",
    summary:
      "ResearchRabbit lets you build evolving multi-paper collections with Zotero sync and email alerts for free, while Connected Papers generates crisp single-seed similarity graphs for rapid field orientation.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Free for researchers (core features free)",
        toolBValue: "Academic from ~$6/mo (annual); Business from ~$15/mo",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Full collection graphs, alerts, and Zotero sync free",
        toolBValue: "5 free graphs per month",
      },
      {
        dimension: "Deployment",
        toolAValue: "Cloud web app with Zotero integration",
        toolBValue: "Cloud web app",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "BibTeX export and Zotero sync",
        toolBValue: "BibTeX export per graph or paper",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Grounded in Semantic Scholar / OpenAlex citation metadata",
        toolBValue: "Grounded in Semantic Scholar co-citation / bibliographic coupling",
      },
      {
        dimension: "MCP Support",
        toolAValue: "No MCP support",
        toolBValue: "No MCP support",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Ongoing collection curation, author networks, and new-paper alerts",
        toolBValue: "Instant visual snapshot of prior and derivative work from one paper",
      },
    ],
    chooseAIf: [
      "You want a completely free discovery workspace that syncs bidirectionally with Zotero collections.",
      "You prefer exploring from multiple seed papers at once and receiving alerts when new related papers drop.",
      "You want to pivot between citation networks and co-author networks.",
    ],
    chooseBIf: [
      "You have one strong seed paper and want a single, uncluttered force-directed similarity graph in seconds.",
      "You love the dedicated Prior Works and Derivative Works tabs to trace a subfield's lineage quickly.",
      "You only run a few visual maps per month and do not want to manage collections.",
    ],
    verdict:
      "Start with ResearchRabbit for ongoing, free multi-seed exploration and Zotero syncing; keep Connected Papers handy when you want the cleanest one-click visual snapshot of a single seed paper's prior and derivative works.",
    faqs: [
      {
        question: "How does Connected Papers compute similarity?",
        answer:
          "Connected Papers uses co-citation and bibliographic coupling metrics rather than raw direct citations alone, so two papers can appear close together even if neither directly cites the other.",
      },
      {
        question: "Is ResearchRabbit really free?",
        answer:
          "Yes. ResearchRabbit's core discovery, collection, Zotero sync, and alert features remain free for individual researchers.",
      },
      {
        question: "Which tool is better for newly published arXiv preprints?",
        answer:
          "Both depend on upstream index latency (Semantic Scholar/OpenAlex). Brand-new preprints with zero citations often take days or weeks to form rich graphs in either tool.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "litmaps-vs-research-rabbit",
    title: "Litmaps vs ResearchRabbit: Chronological Citation Maps vs Collection Discovery",
    metaDescription:
      "Compare Litmaps and ResearchRabbit on timeline visualization, literature monitoring alerts, seed maps, pricing, and systematic review workflows.",
    pillar: "stem",
    toolASlug: "litmaps",
    toolBSlug: "research-rabbit",
    summary:
      "Litmaps excels at clean chronological citation maps and structured literature monitoring for paid power users, while ResearchRabbit wins on free multi-seed curation and Zotero sync.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Pro from ~$12.50/mo (annual); Team plans available",
        toolBValue: "Free for individual researchers",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Up to 2 maps, 100 articles per map, limited monitoring",
        toolBValue: "Unlimited collections, graphs, alerts, and Zotero sync",
      },
      {
        dimension: "Deployment",
        toolAValue: "Cloud web app (BibTeX/RIS/CSV import & export)",
        toolBValue: "Cloud web app with direct Zotero sync",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "BibTeX export supported",
        toolBValue: "BibTeX export + Zotero Better BibTeX pipeline",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Grounded in OpenAlex/Semantic Scholar/Crossref metadata",
        toolBValue: "Grounded in Semantic Scholar/OpenAlex citation metadata",
      },
      {
        dimension: "MCP Support",
        toolAValue: "No MCP support",
        toolBValue: "No MCP support",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Visualizing field evolution over time and auditing review completeness",
        toolBValue: "Free iterative discovery and Zotero-synced reading lists",
      },
    ],
    chooseAIf: [
      "You want clear publication-date vs. citation-count axes to see how a research topic evolved chronologically.",
      "You need shareable, publication-friendly visual maps and structured monitoring for a long-running thesis or review.",
      "You want a fast Seed Map check to confirm you did not miss seminal papers in a bibliography.",
    ],
    chooseBIf: [
      "You want unlimited collections and alerts at $0 cost.",
      "You rely on automatic two-way Zotero collection syncing.",
      "You enjoy exploratory, recommendation-driven browsing across papers and authors.",
    ],
    verdict:
      "Choose ResearchRabbit if you want a free, Zotero-connected discovery hub; upgrade to Litmaps if you need chronological visualization axes, multi-map project organization, and rigorous bibliography completeness checks.",
    faqs: [
      {
        question: "Can I import my entire `.bib` file into Litmaps?",
        answer:
          "Yes. Litmaps lets you upload a `.bib` or RIS file to visualize your existing references on a timeline and immediately surface highly connected papers you missed.",
      },
      {
        question: "Does Litmaps have a direct Zotero integration like ResearchRabbit?",
        answer:
          "Litmaps supports BibTeX/RIS import and export from Zotero, whereas ResearchRabbit provides a tighter live collection sync with your Zotero account.",
      },
      {
        question: "Which tool is easier for PhD literature chapters?",
        answer:
          "Many PhD students use ResearchRabbit during early exploration and Litmaps' chronological axis when structuring the historical narrative of their related-work section.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "originality-ai-vs-gptzero",
    title: "Originality.ai vs GPTZero: Editorial AI Screening Compared",
    metaDescription:
      "Originality.ai vs GPTZero for academic screening: Originality publishes Pro at $14.95/month or $12.95/month billed yearly; GPTZero publishes a free 10,000-word monthly plan and classroom writing reports.",
    pillar: "stem",
    toolASlug: "originality-ai",
    toolBSlug: "gptzero",
    summary:
      "These tools solve different screening jobs. Originality.ai's official pricing bundles AI detection and plagiarism checks, with a free limited plan and Pro at $14.95/month or $12.95/month billed yearly. GPTZero's official pages describe a free plan of 10,000 words per month, sentence highlights, Google Docs writing replay, and classroom integrations. Neither score is proof of misconduct.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Pro $14.95/mo, or $12.95/mo billed yearly; Enterprise $179/mo",
        toolBValue: "Paid plans listed on gptzero.me/pricing; Premium valued at $288/year on the educator page",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Free plan: 10K words, 100 one-time credits, 1 credit = 100 words",
        toolBValue: "Free plan covers up to 10,000 words per month",
      },
      {
        dimension: "Deployment",
        toolAValue: "Cloud web app + Chrome extension + API",
        toolBValue: "Cloud web app + Chrome extension + Canvas/Google Docs + API",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Plain text / PDF / DOCX only (strip LaTeX first)",
        toolBValue: "Plain text / PDF / DOCX only (strip LaTeX first)",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Plagiarism & fact-check add-ons; not a BibTeX verifier",
        toolBValue: "Basic source/hallucination check features; not a BibTeX verifier",
      },
      {
        dimension: "MCP Support",
        toolAValue: "No official MCP server (REST API available)",
        toolBValue: "No official MCP server (REST API available)",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Publisher/agency triage combining strict AI detection and plagiarism",
        toolBValue: "Academic screening with sentence highlights and Google Docs authorship reports",
      },
    ],
    chooseAIf: [
      "You run an editorial desk or publication workflow that needs AI detection and plagiarism scanning in a single credit-based API.",
      "You want aggressive sensitivity settings (Turbo/Lite models) to flag heavily paraphrased AI copy.",
      "You prefer pay-as-you-go credits instead of a recurring monthly subscription.",
    ],
    chooseBIf: [
      "You work in academia and want a generous free tier plus lower false-positive tuning for formal and ESL prose.",
      "You value writing-process verification (Chrome/Google Docs revision replay) over raw probability scores alone.",
      "You need transparent sentence-level highlighting to discuss drafts constructively with students or co-authors.",
    ],
    verdict:
      "Use GPTZero when the workflow is classroom review: official pages document a 10,000-word monthly free plan, scans over 10,000 characters requiring a free account, Google Docs writing replay, and Canvas or Classroom integrations. Use Originality.ai when a publisher needs AI detection plus plagiarism checks in one credit system: official pricing lists Pro at $14.95/month or $12.95/month billed yearly, and Enterprise at $179/month with API access. Sources: https://gptzero.me/pricing, https://gptzero.me, and https://www.originality.ai/pricing. Treat either score as a conversation starter, not a misconduct verdict.",
    faqs: [
      {
        question: "Do AI detectors produce false positives on STEM or ESL papers?",
        answer:
          "Yes. Formulaic methods sections, standard statistical phrasing, and Grammarly/Paperpal copy-editing can trigger false positives on any detector. Never reject or penalize a manuscript based solely on a detector score.",
      },
      {
        question: "Should I paste raw LaTeX into Originality.ai or GPTZero?",
        answer:
          "No. Raw LaTeX commands skew token perplexity and burstiness metrics. Always compile to PDF or strip commands to plain prose before running a screening check.",
      },
      {
        question: "Which tool offers an API for automated editorial triage?",
        answer:
          "Both Originality.ai and GPTZero offer REST APIs for batch scanning and CMS/submission-portal integration.",
      },
    ],
    lastVerified: "2026-12-27",
  },
  {
    slug: "mathpix-vs-mineru",
    title: "Mathpix vs MinerU: Paid Gold-Standard Equation OCR vs Open-Source Local PDF Parsing",
    metaDescription:
      "Compare Mathpix and MinerU for converting scientific PDFs, complex equations, and tables into clean LaTeX and Markdown.",
    pillar: "stem",
    toolASlug: "mathpix",
    toolBSlug: "mineru",
    summary:
      "Mathpix delivers the fastest, most accurate interactive snip-to-LaTeX experience in the cloud, while MinerU gives you a free, open-source, self-hostable pipeline for bulk PDF-to-Markdown/LaTeX conversion.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Pro from ~$4.99/mo (annual); API billed per page/snip",
        toolBValue: "Free & open source (AGPL-3.0 / Apache components); pay only for GPU",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Limited free snips and PDF pages per month",
        toolBValue: "Unlimited local open-source execution",
      },
      {
        dimension: "Deployment",
        toolAValue: "Cloud API + desktop Snip app (Mac/Win/Linux) + mobile",
        toolBValue: "Local/self-hosted Python CLI (CUDA/MPS/CPU) + web demo",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Best-in-class — equations, tables, matrices, and full PDF-to-TeX",
        toolBValue: "Strong — extracts inline/display LaTeX math and HTML/Markdown tables",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "No citation verification (OCR/conversion tool)",
        toolBValue: "No citation verification (layout/OCR pipeline)",
      },
      {
        dimension: "MCP Support",
        toolAValue: "No official MCP server (REST API wraps easily)",
        toolBValue: "Community MCP wrappers exist; runs cleanly via local CLI",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Instant screenshot-to-LaTeX snips and handwritten math digitization",
        toolBValue: "Batch-converting hundreds of local STEM PDFs for RAG or LLM context",
      },
    ],
    chooseAIf: [
      "You want an instant desktop hotkey to screenshot any equation, table, or handwritten derivation and paste clean LaTeX in two seconds.",
      "You need top-tier accuracy on dense multi-line equations, chemistry diagrams, and noisy scans without managing GPUs.",
      "You only convert a few dozen pages or snips a month and want zero setup overhead.",
    ],
    chooseBIf: [
      "You are batch-parsing hundreds or thousands of scientific PDFs into LLM-ready Markdown and LaTeX for RAG or coding agents.",
      "You handle confidential preprints or grant PDFs that cannot leave your local workstation or lab GPU server.",
      "You want $0 per-page marginal cost using open-source models.",
    ],
    verdict:
      "Use Mathpix for day-to-day interactive equation snips and handwritten notes; deploy MinerU when you need private, zero-marginal-cost batch conversion of large STEM PDF libraries.",
    faqs: [
      {
        question: "Does MinerU require an NVIDIA GPU?",
        answer:
          "A GPU (8 GB+ VRAM recommended) makes MinerU dramatically faster, though it can run on Apple Silicon (MPS) or CPU for smaller batches.",
      },
      {
        question: "Which tool handles multi-column IEEE/ACM PDFs better?",
        answer:
          "Both preserve multi-column reading order well. Mathpix is slightly cleaner on complex aligned equations and chemistry notation, while MinerU excels at full-document layout segmentation into Markdown plus extracted figures.",
      },
      {
        question: "Can I feed MinerU output directly into an AI coding agent?",
        answer:
          "Yes. MinerU outputs clean Markdown with `$...$` and `$$...$$` math blocks alongside extracted images, making it ideal for local agent context or Zotero RAG pipelines.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "cursor-vs-windsurf",
    title: "Cursor vs Windsurf: Head-to-Head Comparison of AI-Native IDEs",
    metaDescription:
      "Compare Cursor and Windsurf on multi-file agentic edits, Tab autocomplete, MCP server support, pricing, and large-repo performance.",
    pillar: "developer",
    toolASlug: "cursor",
    toolBSlug: "windsurf",
    summary:
      "Cursor leads on Tab autocomplete speed, model selection breadth, and ecosystem maturity, while Windsurf counters with competitive pricing and tight Cascade context tracking.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Pro from ~$20/mo; Pro+/Ultra tiers for heavy agent usage",
        toolBValue: "Pro from ~$15/mo; Teams from ~$30/user/mo",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Hobby tier with limited Tab completions and agent requests",
        toolBValue: "Free tier with monthly prompt credits and autocomplete",
      },
      {
        dimension: "Deployment",
        toolAValue: "Local VS Code fork desktop IDE + cloud model inference",
        toolBValue: "Local VS Code fork desktop IDE + cloud model inference",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Full VS Code LaTeX Workshop compatibility",
        toolBValue: "Full VS Code LaTeX Workshop compatibility",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Via external MCP servers or local CLI scripts only",
        toolBValue: "Via external MCP servers or local CLI scripts only",
      },
      {
        dimension: "MCP Support",
        toolAValue: "First-class stdio & SSE/Streamable HTTP MCP via `.cursor/mcp.json`",
        toolBValue: "First-class MCP client support inside Cascade",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Fast multi-line Tab edits, background agents, and mature rules/MCP setups",
        toolBValue: "Cost-conscious agentic coding with deep implicit repo context",
      },
    ],
    chooseAIf: [
      "You want the sharpest predictive Tab autocomplete and multi-file Composer/Agent workflows.",
      "You rely on project-scoped `.cursor/rules` and a massive community ecosystem of tested MCP configs.",
      "You frequently switch between frontier reasoning models inside one IDE.",
    ],
    chooseBIf: [
      "You want a lower Pro entry price ($15/mo) with strong agentic Cascade flows.",
      "You prefer an editor that automatically tracks terminal outputs and recent edits without heavy manual `@` tagging.",
      "You want built-in preview and deploy workflows for fast web prototypes.",
    ],
    verdict:
      "Cursor remains the overall benchmark for daily Tab velocity, agent reliability, and MCP tooling maturity; Windsurf is a compelling lower-cost alternative if Cascade's automatic context flow fits your style.",
    faqs: [
      {
        question: "Can both Cursor and Windsurf import my VS Code extensions and keybindings?",
        answer:
          "Yes. Both are VS Code forks that import your existing extensions (including LaTeX Workshop), settings, and keybindings during onboarding.",
      },
      {
        question: "Do both editors support local MCP servers?",
        answer:
          "Yes. Both support configuring local stdio and remote HTTP/SSE MCP servers so the agent can query Zotero, GitHub, docs, or local databases.",
      },
      {
        question: "Which IDE is better for writing LaTeX papers with AI?",
        answer:
          "Both work well with LaTeX Workshop, though Cursor's predictive Tab completions and `.cursor/rules` make it slightly smoother for repetitive equation and table editing.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "claude-code-vs-codex-cli",
    title: "Claude Code vs Codex CLI: Terminal AI Coding Agents Compared",
    metaDescription:
      "Compare Anthropic's Claude Code and OpenAI's Codex CLI on multi-file reasoning, MCP support, sandboxing, open-source status, and pricing.",
    pillar: "developer",
    toolASlug: "claude-code",
    toolBSlug: "codex-cli",
    summary:
      "Claude Code excels at deep codebase comprehension, hooks, and native MCP orchestration, while Codex CLI offers an open-source, sandbox-first terminal runner tightly coupled to OpenAI's reasoning models.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Included with Claude Pro/Max ($20–$200/mo) or pay-as-you-go API",
        toolBValue: "Open-source CLI; uses ChatGPT Plus/Pro ($20–$200/mo) or OpenAI API",
      },
      {
        dimension: "Free Tier",
        toolAValue: "No free tier (requires paid subscription or API credits)",
        toolBValue: "CLI is Apache-2.0 free; requires paid ChatGPT plan or API credits",
      },
      {
        dimension: "Deployment",
        toolAValue: "Local terminal CLI + IDE extensions (cloud model inference)",
        toolBValue: "Local open-source terminal CLI with OS-level sandboxing",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Strong — edits `.tex`/`.bib` and runs `latexmk` verification loops",
        toolBValue: "Strong — edits `.tex`/`.bib` and runs local build/lint commands",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Can run Crossref/BibTeX check scripts and Zotero MCP tools",
        toolBValue: "Can run local Python/BibTeX validation scripts and MCP tools",
      },
      {
        dimension: "MCP Support",
        toolAValue: "Best-in-class — native `claude mcp add`, project `.mcp.json`, hooks",
        toolBValue: "Supported via `config.toml` MCP server configuration",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Complex multi-file refactors, MCP-heavy research repos, and custom subagents",
        toolBValue: "Sandboxed autonomous execution, OpenAI reasoning workflows, and open-source auditing",
      },
    ],
    chooseAIf: [
      "You want the richest terminal agent ergonomics: `CLAUDE.md` project memory, hooks, subagents, and effortless MCP server management.",
      "Your work involves large cross-file architecture refactors, research codebases, or iterative test-and-fix loops.",
      "You already subscribe to Claude Pro/Max or Anthropic API.",
    ],
    chooseBIf: [
      "You want an open-source (Apache-2.0) CLI with strict OS-level filesystem and network sandboxing out of the box.",
      "You prefer OpenAI's reasoning models for algorithmic, math-heavy, or specification-driven tasks.",
      "You already pay for ChatGPT Plus/Pro or OpenAI API credits.",
    ],
    verdict:
      "Choose Claude Code for day-to-day repository engineering and MCP-rich workflows; choose Codex CLI when you want an open-source, tightly sandboxed terminal runner backed by OpenAI's reasoning models.",
    faqs: [
      {
        question: "Can I use Claude Code and Codex CLI in the same repository?",
        answer:
          "Yes. Both respect standard Git workflows and project instruction files (`CLAUDE.md` and `AGENTS.md`), so many engineers use one for implementation and the other for independent code review.",
      },
      {
        question: "Do either of these tools work with local Ollama models?",
        answer:
          "Codex CLI supports custom OpenAI-compatible provider endpoints out of the box, whereas Claude Code targets Anthropic's Messages API (or compatible proxies).",
      },
      {
        question: "Which has better MCP support?",
        answer:
          "Claude Code has the most mature MCP ergonomics, with built-in CLI commands (`claude mcp add`), scoped project configs, and seamless tool discovery.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "cline-vs-continue",
    title: "Cline vs Continue: Autonomous VS Code Agent vs Customizable Local Copilot",
    metaDescription:
      "Compare Cline and Continue on BYOK model flexibility, local Ollama support, autonomous multi-file edits, MCP integration, and Tab autocomplete.",
    pillar: "developer",
    toolASlug: "cline",
    toolBSlug: "continue",
    summary:
      "Cline turns standard VS Code into an autonomous, human-in-the-loop coding agent with rich MCP support, while Continue excels at modular Tab autocomplete, local Ollama setups, and team-shared prompts.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Free & open source (Apache-2.0); pay only for BYOK LLM APIs",
        toolBValue: "Free & open source (Apache-2.0); optional paid team hub",
      },
      {
        dimension: "Free Tier",
        toolAValue: "100% free extension; $0 with local Ollama/LM Studio models",
        toolBValue: "100% free extension; $0 with local Ollama/vLLM models",
      },
      {
        dimension: "Deployment",
        toolAValue: "Local VS Code extension (cloud APIs or local LLMs)",
        toolBValue: "Local VS Code & JetBrains extension + CLI (cloud or local LLMs)",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Runs inside VS Code alongside LaTeX Workshop and terminal builds",
        toolBValue: "Runs inside VS Code/JetBrains with custom LaTeX context providers",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Via MCP servers or terminal verification scripts",
        toolBValue: "Via MCP servers or custom context providers",
      },
      {
        dimension: "MCP Support",
        toolAValue: "Excellent — native MCP marketplace and one-click server setup",
        toolBValue: "Supported via `config.yaml` MCP blocks",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Step-by-step autonomous multi-file edits and terminal execution in VS Code",
        toolBValue: "Open-source Tab autocomplete + JetBrains + local model customization",
      },
    ],
    chooseAIf: [
      "You want an autonomous Plan/Act agent inside stock VS Code that edits files, runs terminal commands, and checks browser output with your approval.",
      "You want transparent per-request token cost tracking across Anthropic, OpenAI, OpenRouter, Bedrock, or local models.",
      "You want first-class MCP server discovery and setup right inside the sidebar.",
    ],
    chooseBIf: [
      "You need fast, local-model Tab autocomplete (e.g., Qwen/DeepSeek via Ollama) in addition to chat and agent mode.",
      "You work in JetBrains IDEs (PyCharm, IntelliJ, CLion) where Cline is not native.",
      "You want version-controlled YAML configs to standardize models and rules across an engineering team.",
    ],
    verdict:
      "Install Cline when you want the strongest open-source autonomous coding agent inside VS Code; install Continue when you need open-source Tab autocomplete, JetBrains support, or local-first Ollama customization.",
    faqs: [
      {
        question: "Can I run Cline and Continue together in VS Code?",
        answer:
          "Yes. A very common open-source stack is using Continue for fast local Tab autocomplete and Cline for heavy multi-file Plan/Act agent tasks.",
      },
      {
        question: "Why can Cline get expensive on large repositories?",
        answer:
          "Because Cline passes rich file and terminal context on every agent turn. Enabling prompt caching (e.g., on Claude or OpenRouter) and scoping tasks cleanly keeps API spend predictable.",
      },
      {
        question: "Do both extensions work completely offline?",
        answer:
          "Yes, when pointed at a local inference server such as Ollama, LM Studio, or vLLM, with no code leaving your machine.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "lovable-vs-bolt-new",
    title: "Lovable vs Bolt.new: Full-Stack Supabase Apps vs In-Browser WebContainer Prototyping",
    metaDescription:
      "Compare Lovable and Bolt.new on UI polish, backend/auth wiring, GitHub sync, framework flexibility, pricing, and shipping research demos.",
    pillar: "developer",
    toolASlug: "lovable",
    toolBSlug: "bolt-new",
    summary:
      "Lovable produces cleaner full-stack React + Supabase apps with two-way GitHub sync, while Bolt.new gives you an instant in-browser Node WebContainer supporting broader JS frameworks.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Pro from ~$25/mo (credit-based tiers)",
        toolBValue: "Pro from ~$20/mo (token-based tiers)",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Daily free prompt credits on public projects",
        toolBValue: "Daily and monthly free token allowance",
      },
      {
        dimension: "Deployment",
        toolAValue: "Cloud app builder with one-click deploy & GitHub sync",
        toolBValue: "Browser WebContainer runtime + Netlify/cloud deploy",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Can render KaTeX/MathJax in generated web apps",
        toolBValue: "Can install KaTeX/MathJax packages in WebContainer",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Not a citation tool",
        toolBValue: "Not a citation tool",
      },
      {
        dimension: "MCP Support",
        toolAValue: "Limited / connector-based integrations",
        toolBValue: "Limited / API & connector integrations",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Polished SaaS MVPs and interactive research portals with auth & DB",
        toolBValue: "Rapid multi-framework frontend prototypes and interactive sandboxes",
      },
    ],
    chooseAIf: [
      "You want polished Tailwind/shadcn UI aesthetics and smooth Supabase auth/database wiring out of the box.",
      "You plan to hand the generated repo over to Cursor or Claude Code via clean two-way GitHub sync.",
      "You are building a public-facing benchmark dashboard or research portal quickly.",
    ],
    chooseBIf: [
      "You want full control over npm packages and frameworks (Astro, Next.js, Svelte, Vite) inside an instant browser terminal.",
      "You prefer inspecting and editing files live inside a WebContainer IDE before exporting.",
      "You want a lower starting Pro tier for quick throwaway prototypes.",
    ],
    verdict:
      "Choose Lovable for cleaner full-stack React + Supabase apps that sync cleanly to GitHub; choose Bolt.new when you want browser-native terminal access and flexibility across JavaScript frameworks.",
    faqs: [
      {
        question: "Can I export code from Lovable and Bolt.new to host myself?",
        answer:
          "Yes. Both let you export or sync the full source repository to GitHub so you can deploy on Vercel, Netlify, or your own infrastructure without lock-in.",
      },
      {
        question: "Which tool burns fewer credits on bug-fix loops?",
        answer:
          "Both can consume tokens quickly if you debug complex state via chat. The best workflow is generating the initial 80% in Lovable or Bolt.new, then syncing to GitHub and finishing edge cases in Cursor or Claude Code.",
      },
      {
        question: "Can either tool run Python backends like FastAPI or PyTorch?",
        answer:
          "Neither is built for native Python/GPU backends (use Replit or a dedicated Python API host paired with a Lovable/Bolt frontend).",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "bolt-new-vs-replit",
    title: "Bolt.new vs Replit: Browser JS Prototyper vs Full Cloud IDE & Hosting",
    metaDescription:
      "Compare Bolt.new and Replit on Python/backend support, cloud hosting, AI Agent workflows, pricing, and shipping live research demos.",
    pillar: "developer",
    toolASlug: "bolt-new",
    toolBSlug: "replit",
    summary:
      "Bolt.new is faster for pure JavaScript/TypeScript frontend prototypes in the browser, while Replit provides real Linux containers for Python, databases, and always-on cloud deployments.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Pro from ~$20/mo (token-based)",
        toolBValue: "Core from ~$20/mo (annual) + usage-based compute/agent credits",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Free daily/monthly token allowance",
        toolBValue: "Starter tier with limited public Repls and Agent trials",
      },
      {
        dimension: "Deployment",
        toolAValue: "Browser WebContainer + external deploy (Netlify/Vercel)",
        toolBValue: "Cloud Nix/Linux containers with built-in Autoscale & Postgres hosting",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Web KaTeX/MathJax only",
        toolBValue: "Can run Python/Pandoc/TeX tools inside Linux containers",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Not a citation tool",
        toolBValue: "Can host custom Python citation/BibTeX verification services",
      },
      {
        dimension: "MCP Support",
        toolAValue: "Limited",
        toolBValue: "Can build and host custom Python/TS MCP servers directly",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Instant React/Vite UI mockups and client-side interactive demos",
        toolBValue: "Full-stack Python + web apps, Streamlit/Gradio demos, and hosted APIs",
      },
    ],
    chooseAIf: [
      "Your demo is purely JavaScript/TypeScript and you want the fastest prompt-to-preview loop in the browser.",
      "You plan to export the repo to Vercel or GitHub rather than paying for managed container hosting.",
      "You want lightweight UI iteration without managing server environments.",
    ],
    chooseBIf: [
      "Your research demo needs Python (FastAPI, Streamlit, pandas, SciPy), background workers, or a managed PostgreSQL database.",
      "You want built-in cloud hosting, secrets management, and multiplayer browser editing in one platform.",
      "You want to build and deploy a custom remote MCP server without touching AWS or Docker.",
    ],
    verdict:
      "Pick Bolt.new for rapid frontend-only prototypes; pick Replit whenever your project needs Python, server-side APIs, a real database, or zero-DevOps cloud hosting.",
    faqs: [
      {
        question: "Why can't Bolt.new run heavy Python packages?",
        answer:
          "Bolt.new runs inside StackBlitz WebContainers (a browser-based Node.js environment), whereas Replit provisions full cloud Linux containers capable of running Python, C extensions, and databases.",
      },
      {
        question: "Is Replit good for shipping academic paper companion demos?",
        answer:
          "Yes. Replit is one of the fastest ways to host an interactive Python + web demo with a custom URL and persistent backend without configuring cloud VMs.",
      },
      {
        question: "How do costs compare at scale?",
        answer:
          "Both charge for AI agent usage, and Replit also meters cloud compute and egress. For high-traffic production apps, exporting to dedicated cloud hosting is usually cheaper.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "n8n-vs-make",
    title: "n8n vs Make: Self-Hostable AI Workflow Engine vs Visual SaaS Automation",
    metaDescription:
      "Compare n8n and Make on self-hosting, AI agent & MCP nodes, operation-based vs execution-based pricing, and research automation workflows.",
    pillar: "developer",
    toolASlug: "n8n",
    toolBSlug: "make",
    summary:
      "n8n gives technical teams fair-code self-hosting, native AI agent/MCP nodes, and execution-based pricing, while Make offers a polished no-code visual builder with thousands of turnkey SaaS connectors.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Self-hosted Community free; Cloud Starter from ~€20/mo",
        toolBValue: "Core from ~$9/mo (10,000 operations); Pro from ~$16/mo",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Unlimited self-hosted workflows (Community Edition); 14-day cloud trial",
        toolBValue: "1,000 operations/month and 2 active scenarios free",
      },
      {
        dimension: "Deployment",
        toolAValue: "Hybrid — Docker self-hosted or managed n8n Cloud",
        toolBValue: "Cloud SaaS only",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Can shell out or call Pandoc/LaTeX services when self-hosted",
        toolBValue: "Via external HTTP/API webhooks only",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Easy to chain Crossref/OpenAlex/arXiv APIs with JS/Python nodes",
        toolBValue: "Possible via HTTP modules and JSON parsers",
      },
      {
        dimension: "MCP Support",
        toolAValue: "Strong — native MCP Client and MCP Server trigger nodes",
        toolBValue: "Growing — cloud MCP connector support",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "High-volume AI pipelines, arXiv/paper digests, and private self-hosted agents",
        toolBValue: "Fast no-code SaaS integrations across CRM, Slack, Google Workspace, and Notion",
      },
    ],
    chooseAIf: [
      "You want to self-host on a $5 VPS or lab server with unlimited executions and full data privacy.",
      "You build multi-step AI agent pipelines (LLM loops, Firecrawl, vector stores, MCP servers) where per-operation billing would explode.",
      "You are comfortable dropping into JavaScript or Python code nodes when an integration needs custom logic.",
    ],
    chooseBIf: [
      "You want a purely managed cloud tool with a gentle visual learning curve and a low $9/mo entry price.",
      "Your automations connect mainstream business SaaS apps (Slack, Gmail, Airtable, HubSpot) with minimal custom code.",
      "You do not want to maintain Docker containers, SSL certs, or server updates.",
    ],
    verdict:
      "Choose n8n for AI research agents, high-volume scraping/alert loops, and self-hosted privacy; choose Make for quick, low-volume no-code SaaS automations where managed simplicity beats infrastructure control.",
    faqs: [
      {
        question: "Why is n8n cheaper than Make for AI and scraping loops?",
        answer:
          "n8n Cloud bills per workflow execution (regardless of how many items loop inside it), and self-hosted n8n is free. Make bills per individual module operation, which adds up rapidly when looping over 100 arXiv papers.",
      },
      {
        question: "Can n8n act as an MCP server for Claude Code or Cursor?",
        answer:
          "Yes. n8n includes native MCP Server Trigger and MCP Client nodes, letting you expose any n8n workflow directly as a callable tool to your coding agent.",
      },
      {
        question: "Is n8n strictly open source?",
        answer:
          "n8n uses a Sustainable Use License (fair-code, source-available): free for internal business and personal self-hosting, with commercial restrictions on reselling n8n itself as a hosted service.",
      },
    ],
    lastVerified: "2026-12-26",
  },
  {
    slug: "firecrawl-vs-apify",
    title: "Firecrawl vs Apify: LLM-Ready Markdown Crawling vs Full Scraping Infrastructure",
    metaDescription:
      "Firecrawl vs Apify using official 2026 pricing: Firecrawl bills credits per scraped page, while Apify bills prepaid platform usage plus Actor events, proxies, and compute.",
    pillar: "developer",
    toolASlug: "firecrawl",
    toolBSlug: "apify",
    summary:
      "Choose by billing unit and target type. Firecrawl's official pricing charges 1 credit per basic scraped or crawled page. Apify's official pricing charges prepaid platform usage, Actor events, compute units, and proxies. Firecrawl fits documentation-to-Markdown jobs; Apify fits Actor-backed or anti-bot targets.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Hobby $19/mo, or $16/mo billed annually, for 15,000 credits; self-host option",
        toolBValue: "Starter $19/mo with $19 prepaid usage, then pay as you go",
      },
      {
        dimension: "Free Tier",
        toolAValue: "1,000 credits per month, about 1,000 basic pages, no card required",
        toolBValue: "$5 free usage per month; unused prepaid usage does not roll over",
      },
      {
        dimension: "Deployment",
        toolAValue: "Hybrid — managed Cloud API or self-hosted Docker stack",
        toolBValue: "Cloud serverless Actor platform (open-source Crawlee SDK locally)",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Extracts web math/HTML into clean Markdown",
        toolBValue: "Custom Actor parsers can extract HTML, PDFs, or raw DOM",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Captures source URLs and metadata for RAG grounding",
        toolBValue: "Stores structured JSON datasets with full source provenance",
      },
      {
        dimension: "MCP Support",
        toolAValue: "Official Firecrawl MCP server for instant agent web scraping",
        toolBValue: "Official Apify MCP server exposing Store Actors to agents",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Converting docs sites and articles into clean Markdown/JSON for LLMs",
        toolBValue: "Heavy anti-bot targets, social/academic directories, and scheduled pipelines",
      },
    ],
    chooseAIf: [
      "Your primary goal is turning documentation portals, blogs, or web pages into clean, noise-free Markdown for RAG or coding agents.",
      "You want a dead-simple `/crawl`, `/scrape`, or `/extract` API plus an official MCP server.",
      "You want the option to self-host the core open-source engine via Docker.",
    ],
    chooseBIf: [
      "You need to scrape complex dynamic targets (Google Scholar, GitHub, LinkedIn, e-commerce) using pre-built Actors with managed residential proxies.",
      "You want scheduled cloud runs, dataset storage, webhooks, and custom Playwright/Crawlee scripts at scale.",
      "You prefer a recurring $5/month free credit for ongoing small scraping jobs.",
    ],
    verdict:
      "Use Firecrawl when the input is a documentation site and the output should be Markdown or JSON for an agent. Official pricing effective 2026-12-21: Free 1,000 credits/month, Hobby $19/month or $16/month billed annually, Standard $99/month or $83/month billed annually. Use Apify when the target needs a Store Actor, residential proxy, or scheduled dataset run. Official Apify pricing: Free $5/month usage, Starter $19/month, residential proxies $8/GB on Free. Sources: https://www.firecrawl.dev/pricing and https://apify.com/pricing.",
    faqs: [
      {
        question: "Does Firecrawl handle JavaScript-rendered documentation sites?",
        answer:
          "Yes. Firecrawl renders dynamic JS frameworks (Docusaurus, Nextra, Mintlify, React SPAs), strips navigation chrome, and returns clean Markdown.",
      },
      {
        question: "Can Apify also output LLM-ready Markdown?",
        answer:
          "Yes. Apify's Website Content Crawler Actor converts sites into Markdown specifically for RAG pipelines, though Firecrawl's API is simpler for one-off agent tool calls.",
      },
      {
        question: "Do both tools provide official MCP servers?",
        answer:
          "Yes. Both Firecrawl and Apify maintain official MCP servers that plug straight into Claude Code, Cursor, and Windsurf.",
      },
    ],
    lastVerified: "2026-12-27",
  },
  {
    slug: "github-copilot-vs-cursor",
    title: "GitHub Copilot vs Cursor: Enterprise IDE Incumbent vs AI-Native Speed",
    metaDescription:
      "Compare GitHub Copilot and Cursor on agent mode, Tab autocomplete, enterprise compliance, multi-IDE support, MCP, and pricing.",
    pillar: "developer",
    toolASlug: "github-copilot",
    toolBSlug: "cursor",
    summary:
      "GitHub Copilot wins on enterprise governance, multi-IDE coverage (VS Code, JetBrains, Xcode, Neovim), and lower base pricing, while Cursor leads on multi-line Tab prediction and fast AI-native UX.",
    specRows: [
      {
        dimension: "Pricing",
        toolAValue: "Pro $10/mo (free for verified students/maintainers); Business $19/user/mo",
        toolBValue: "Pro from ~$20/mo; Business/Teams from ~$40/user/mo",
      },
      {
        dimension: "Free Tier",
        toolAValue: "Copilot Free: 2,000 completions + 50 chat/agent requests/month",
        toolBValue: "Hobby tier with limited Tab completions and agent requests",
      },
      {
        dimension: "Deployment",
        toolAValue: "Native extensions for VS Code, JetBrains, Visual Studio, Xcode, Neovim",
        toolBValue: "Standalone VS Code fork desktop IDE",
      },
      {
        dimension: "LaTeX Support",
        toolAValue: "Works in VS Code (LaTeX Workshop), Overleaf workflows via Git, and Neovim",
        toolBValue: "Works in Cursor with VS Code LaTeX Workshop extension",
      },
      {
        dimension: "Citation Verification",
        toolAValue: "Via MCP servers or local scripts",
        toolBValue: "Via MCP servers or local scripts",
      },
      {
        dimension: "MCP Support",
        toolAValue: "Native MCP support in VS Code Copilot Agent Mode",
        toolBValue: "Native MCP support via `.cursor/mcp.json`",
      },
      {
        dimension: "Best Workflow",
        toolAValue: "Enterprise teams, JetBrains/Neovim users, and students with free GitHub Pro",
        toolBValue: "Power users wanting the fastest Tab edits and agentic multi-file workflows",
      },
    ],
    chooseAIf: [
      "You are a verified student, teacher, or open-source maintainer who gets Copilot Pro for free via GitHub Education.",
      "Your organization requires strict GitHub Enterprise SSO, IP indemnity, and centralized policy controls across VS Code, JetBrains, and Xcode.",
      "You want a $10/mo entry price inside stock VS Code without switching to a forked editor.",
    ],
    chooseBIf: [
      "You live in VS Code-compatible workflows and want the fastest predictive multi-line Tab edits and diff application.",
      "You rely heavily on agentic multi-file refactors, background agents, and granular `.cursor/rules`.",
      "You want rapid access to the latest frontier coding models and UI innovations.",
    ],
    verdict:
      "Choose GitHub Copilot if you qualify for free academic access, use JetBrains/Neovim, or need turnkey GitHub Enterprise compliance; choose Cursor if you want peak individual coding velocity inside a VS Code-based environment.",
    faqs: [
      {
        question: "Does GitHub Copilot now support MCP servers and Agent Mode?",
        answer:
          "Yes. GitHub Copilot in VS Code supports Agent Mode and MCP servers via `.vscode/mcp.json`, narrowing the feature gap with Cursor.",
      },
      {
        question: "Is Cursor safe for proprietary company repositories?",
        answer:
          "Cursor offers a Privacy Mode (zero data retention with model providers) and SOC 2 compliance, though many enterprises still prefer GitHub Copilot because it sits under existing Microsoft/GitHub procurement.",
      },
      {
        question: "Which tool is cheaper for graduate students?",
        answer:
          "GitHub Copilot Pro is free for verified students through GitHub Education, making it the clear budget winner for PhD students and academic labs.",
      },
    ],
    lastVerified: "2026-12-26",
  },
];

export const COMPARISONS: ComparisonPage[] = [
  ...BASE_COMPARISONS,
  ...COMPARISONS_WAVE3B,
];
