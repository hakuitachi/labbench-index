/**
 * Owner paid products already listed on LabBench Index.
 * Names, prices, and checkout URLs verified from this repo plus the
 * maker product pages that the directory already cross-links.
 */

export interface MakerPaidProduct {
  slug: string;
  name: string;
  shortName: string;
  priceLabel: string;
  summary: string;
  profilePath: string;
  checkoutUrl: string;
  checkoutLabel: string;
}

export const MAKER_PAID_PRODUCTS = {
  "booktabs-studio": {
    slug: "booktabs-studio",
    name: "Booktabs Studio Pro",
    shortName: "Booktabs Studio",
    priceLabel: "$19 one-time",
    summary:
      "Local VS Code and Cursor extension that turns CSV, Markdown, and JSON logs into publication-grade booktabs LaTeX tables. Pro adds ablation highlighting, siunitx alignment, workspace audits, and batch export.",
    profilePath: "/tools/booktabs-studio",
    checkoutUrl: "https://www.creem.io/payment/prod_5mzvcxKSQvxVbeicZbp8so",
    checkoutLabel: "Get Booktabs Studio Pro — $19",
  },
  "worktree-workbench": {
    slug: "worktree-workbench",
    name: "Worktree Workbench Pro",
    shortName: "Worktree Workbench",
    priceLabel: "$29 one-time",
    summary:
      "IntelliJ IDEA and PyCharm plugin that maps every git worktree. Pro adds worktree creation, pruning, and named terminal tabs for CLI coding agents.",
    profilePath: "/tools/worktree-workbench",
    checkoutUrl: "https://www.creem.io/payment/prod_4NhPAhmVzo1Cr5J1MEPYFx",
    checkoutLabel: "Get Worktree Workbench Pro — $29",
  },
  "sheet-bench": {
    slug: "sheet-bench",
    name: "Sheet Bench Pro",
    shortName: "Sheet Bench",
    priceLabel: "$39 one-time",
    summary:
      "Excel .xlsx and .xlsm viewer for IntelliJ-based IDEs. Pro adds editing, saving, and cell-by-cell workbook comparison.",
    profilePath: "/tools/sheet-bench",
    checkoutUrl: "https://www.creem.io/payment/prod_570n34Bmhz1EHXQwPZteRT",
    checkoutLabel: "Get Sheet Bench Pro — $39",
  },
  "complete-academic-publishing-bundle": {
    slug: "complete-academic-publishing-bundle",
    name: "Complete Academic Publishing Bundle",
    shortName: "Academic Publishing Bundle",
    priceLabel: "$59 one-time",
    summary:
      "Eight Draft & Ledger kits covering literature review, submission tracking, figures and tables, reviewer responses, posters, Beamer talks, academic CV, and thesis.",
    profilePath: "/tools/complete-academic-publishing-bundle",
    checkoutUrl: "https://www.creem.io/payment/prod_4oAqVoUHYX0em2HSVXCHhv",
    checkoutLabel: "Get the Academic Bundle — $59",
  },
  citeguard: {
    slug: "citeguard",
    name: "CiteGuard Pro",
    shortName: "CiteGuard",
    priceLabel: "$15 lifetime or $29/year",
    summary:
      "Browser-local BibTeX auditor for retractions, hallucinated DOIs, and arXiv-to-journal upgrades on Scholar, arXiv, IEEE Xplore, and Overleaf. Free single-paper audit; Pro unlocks bulk checks.",
    profilePath: "/tools/citeguard",
    checkoutUrl: "https://www.creem.io/payment/prod_iJaDsaIoPeL5HyQDk4lAn",
    checkoutLabel: "Get CiteGuard Pro — $15 lifetime",
  },
  texclip: {
    slug: "texclip",
    name: "TeXClip Pro",
    shortName: "TeXClip",
    priceLabel: "$15 lifetime",
    summary:
      "Browser-local exporter that turns ChatGPT, Claude, and Perplexity math into Word .docx, Overleaf .tex, and Obsidian Markdown. Free single-message copy; Pro unlocks full-thread export.",
    profilePath: "/tools/texclip",
    checkoutUrl: "https://www.creem.io/payment/prod_2qJAYnWdqCOfSoBs7Z5G8l",
    checkoutLabel: "Get TeXClip Pro — $15 lifetime",
  },
} as const satisfies Record<string, MakerPaidProduct>;

export type MakerPaidProductSlug = keyof typeof MAKER_PAID_PRODUCTS;
