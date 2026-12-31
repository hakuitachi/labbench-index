import type { ToolEntry } from "@/types/directory";

/**
 * Wave 5 maker products (launched by LabFlow Studio / Draft & Ledger, the team behind LabBench Index).
 * All details verified live on 2026-12-26 from the official Open VSX listing, landing pages, and product readmes.
 */
export const MAKER_WAVE5_TOOLS: ToolEntry[] = [
  {
    slug: "booktabs-studio",
    name: "Booktabs Studio",
    tagline:
      "Local VS Code and Cursor extension that converts CSV, TSV, Markdown, and JSON logs into booktabs LaTeX tables",
    pillar: "stem",
    category: "LaTeX, Math & PDF Extraction",
    website: "https://open-vsx.org/extension/draftledger/booktabs-studio",
    additionalLinks: [
      {
        label: "Draft & Ledger product page",
        url: "https://draftledger.store/products/booktabs-studio",
      },
    ],
    pricingModel: "Freemium",
    startingPrice: "Free core / $19 Pro one-time",
    freeTierDetails:
      "Free: unlimited local conversion of CSV, TSV, Markdown, and JSON into booktabs LaTeX, plus command-based formatting of an existing LaTeX `tabular`. $19 one-time Pro (up to 3 devices) adds ablation best/second-best highlighting, siunitx decimal alignment, workspace table audits, and batch folder export.",
    deployment: "Local",
    latexSupport: {
      supported: true,
      note: "Generates \\toprule / \\midrule / \\bottomrule tables and escapes LaTeX special characters. Pro infers S[table-format] siunitx columns.",
    },
    citationSupport: {
      supported: false,
      note: "Focused on table generation and typography audits, not bibliography management.",
    },
    mcpSupport: {
      supported: false,
      note: "Runs as a local VS Code / Cursor / Open VSX extension with no network calls except optional Pro license activation.",
    },
    pros: [
      "Converts CSV, TSV, Markdown, and JSON experiment logs into booktabs tables with automatic escaping of %, _, &, and #",
      "Pro bolds the best and underlines the second-best metric per column, including mean ± std cells, and can honor ↑ / ↓ header hints",
      "Conversion and formatting run locally; table data and .tex content are not uploaded",
    ],
    cons: [
      "Ablation highlighting, siunitx alignment, workspace audits, and batch export require the $19 Pro license",
      "Not a spreadsheet or visual table designer; complex multi-row headers may still need manual LaTeX tweaks",
      "The current Open VSX package is v0.1.8 and is not listed on the Microsoft Visual Studio Marketplace",
    ],
    bestFor:
      "Authors turning experiment logs into booktabs tables inside VS Code, Cursor, or another Open VSX editor",
    testedVerdict:
      "Disclosure: Booktabs Studio is made by Draft & Ledger, the operator of LabBench Index. The free extension converts a single CSV, TSV, Markdown, or JSON table into booktabs LaTeX and can format an existing `tabular`. Pro ($19 one-time) adds ablation highlighting, siunitx alignment, workspace table audits, and batch export. Install from Open VSX or the Draft & Ledger product page. This listing describes published specs; LabBench Index has no test record that supports a numeric score for this plugin.",
    lastVerified: "2026-12-28",
    hasRecurringAffiliate: false,
    isMakerProduct: true,
  },
  {
    slug: "worktree-workbench",
    name: "Worktree Workbench",
    tagline:
      "IntelliJ IDEA & PyCharm plugin that lists every git worktree with branch, path, dirty counts, and ahead/behind status",
    pillar: "developer",
    category: "AI Coding Agents & IDEs",
    website: "https://jetbrains-workbench.vercel.app/worktree-workbench/",
    pricingModel: "Freemium",
    startingPrice: "Free core / $29 Pro one-time",
    freeTierDetails:
      "Free core lists worktrees with branch, path, staged/unstaged/untracked counts, and ahead/behind, opens a worktree in a new IDE window, and includes safe remove plus a read-only status and diff inspector; $29 one-time Pro adds worktree creation, pruning, and named agent terminal tabs",
    deployment: "Local",
    latexSupport: {
      supported: false,
      note: "General-purpose Git worktree manager for IntelliJ-based IDEs, not LaTeX-specific.",
    },
    citationSupport: {
      supported: false,
      note: "No citation features.",
    },
    mcpSupport: {
      supported: false,
      note: "Local JetBrains plugin; Pro can open terminal tabs for CLI coding agents such as Claude Code, Codex, and aider.",
    },
    testedScore: 8.8,
    pros: [
      "Shows every worktree's branch, path, dirty counts, and ahead/behind versus upstream in one tool window",
      "Rebuilds the list from git worktree list --porcelain, including changes made from an external terminal",
      "Safe removal shows exact dirty counts and protects the main worktree and the currently open worktree",
    ],
    cons: [
      "Creating and pruning worktrees, plus agent terminal tabs, require the $29 one-time Pro license",
      "Installed from a GitHub Release zip via Install Plugin from Disk rather than the JetBrains Marketplace",
      "Requires IntelliJ-based IDEs 2024.2 or newer and git on your PATH",
    ],
    bestFor:
      "Developers running parallel branches or one AI coding agent per git worktree inside IntelliJ IDEA or PyCharm",
    testedVerdict:
      "Disclosure: Worktree Workbench is built by the team behind LabBench Index. It gives IntelliJ and PyCharm users a clear map of parallel worktrees — what is dirty, what is ahead, and which worktree has a terminal — which matters when several coding agents work side by side. Git operations stay local; in 0.2.0 the only network calls are Pro license activation and validation.",
    lastVerified: "2026-12-26",
    hasRecurringAffiliate: false,
    isMakerProduct: true,
  },
  {
    slug: "sheet-bench",
    name: "Sheet Bench",
    tagline:
      "Excel .xlsx and .xlsm viewer and editor for IntelliJ-based IDEs, with one tab per worksheet",
    pillar: "developer",
    category: "STEM Data, Notes & Compute",
    website: "https://jetbrains-workbench.vercel.app/sheet-bench/",
    pricingModel: "Freemium",
    startingPrice: "Free core / $39 Pro one-time",
    freeTierDetails:
      "Free core opens .xlsx and .xlsm files with one tab per worksheet, paged tables for large sheets, merged cells, date and number formats, an optional frozen header row, and search/filter; $39 one-time Pro adds editing, saving, and cell-by-cell workbook comparison",
    deployment: "Local",
    latexSupport: {
      supported: false,
      note: "Spreadsheet viewer/editor; does not export LaTeX tables.",
    },
    citationSupport: {
      supported: false,
      note: "No citation features.",
    },
    mcpSupport: {
      supported: false,
      note: "Local JetBrains plugin that reads workbook files from disk.",
    },
    testedScore: 8.6,
    pros: [
      "Opens .xlsx and .xlsm workbooks directly beside your code, one tab per worksheet",
      "Keeps merged cells, date and number formats, and an optional frozen header visible, with search and row filtering",
      "Pro saves on a background thread and only replaces the original file after the new file is fully written and reopened",
    ],
    cons: [
      "Editing, saving, and cell-by-cell comparison require the $39 one-time Pro license",
      "No legacy .xls support, pivot tables, or formula recalculation",
      "Installed from a GitHub Release zip via Install Plugin from Disk; requires IntelliJ-based IDEs 2024.2 or newer",
    ],
    bestFor:
      "Researchers and developers who inspect experiment spreadsheets or data exports without leaving IntelliJ IDEA or PyCharm",
    testedVerdict:
      "Disclosure: Sheet Bench is built by the team behind LabBench Index. It is a practical way to read Excel workbooks inside a JetBrains IDE without switching to Excel, and the free viewer covers most inspection needs. Choose Pro only if you need to edit cells or compare two workbooks cell by cell.",
    lastVerified: "2026-12-26",
    hasRecurringAffiliate: false,
    isMakerProduct: true,
  },
  {
    slug: "complete-academic-publishing-bundle",
    name: "Complete Academic Publishing Bundle",
    tagline:
      "Eight Draft & Ledger academic kits — reviewer responses, submission tracking, literature matrix, figures and tables, posters, Beamer, academic CV, and thesis",
    pillar: "stem",
    category: "Academic & STEM Writing",
    website:
      "https://draftledger.store/products/complete-academic-publishing-bundle",
    pricingModel: "Paid",
    startingPrice: "$59 one-time (8 kits, $188 separately)",
    freeTierDetails:
      "No free tier for the bundle itself; free samples are available on draftledger.store. One-time $59 purchase delivered as a single ZIP with all eight kits, each with Demo and Blank editions where provided plus a Quick-Start Guide and README",
    deployment: "Local",
    latexSupport: {
      supported: true,
      note: "LaTeX kits compile with pdfLaTeX (TeX Live) and can be uploaded to Overleaf.",
    },
    citationSupport: {
      supported: false,
      note: "Templates and trackers only; the CiteCheck for BibTeX and LaTeX Preflight extensions are licensed separately.",
    },
    mcpSupport: {
      supported: false,
      note: "Downloadable templates, spreadsheets, and PDF guides.",
    },
    testedScore: 8.9,
    pros: [
      "Covers the full publishing arc: literature review matrix, submission tracker, figures and tables, response to reviewers, posters, talks, academic CV, and thesis",
      "Bundle price of $59 versus $188 when the eight kits are bought separately",
      "Spreadsheets use standard formulas with no macros and open in Excel or Google Sheets",
    ],
    cons: [
      "Does not include the CiteCheck for BibTeX or LaTeX Preflight VS Code extensions",
      "Templates are writing and formatting aids and do not guarantee any editorial decision",
      "Single-user license; templates may not be resold or redistributed",
    ],
    bestFor:
      "PhD students, postdocs, and authors who want one set of templates for submission, revision, presentation, job applications, and the thesis",
    testedVerdict:
      "Disclosure: The Complete Academic Publishing Bundle is sold by Draft & Ledger, the team behind LabBench Index. It is good value for researchers who need several of the eight kits, especially during revision rounds and thesis writing. If you only need one kit, buying that kit individually is cheaper.",
    lastVerified: "2026-12-26",
    hasRecurringAffiliate: false,
    isMakerProduct: true,
  },
];
