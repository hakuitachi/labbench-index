export type Pillar = "stem" | "developer";

export type Category =
  | "Literature Search & Synthesis"
  | "Academic & STEM Writing"
  | "LaTeX, Math & PDF Extraction"
  | "Reference & Citation Management"
  | "Research Integrity & Detection"
  | "STEM Data, Notes & Compute"
  | "AI Coding Agents & IDEs"
  | "MCP Servers & Agent Tooling"
  | "App Builders & UI Generators"
  | "Web Scraping & Workflow Automation"
  | "LLM APIs, Search & Voice"
  | "Developer Infra & Docs";

export type PricingModel = "Free" | "Freemium" | "Open Source" | "Paid";

export type DeploymentModel = "Cloud" | "Local" | "Hybrid";

export interface CapabilitySpec {
  supported: boolean;
  note: string;
}

export interface ToolEntry {
  slug: string;
  name: string;
  tagline: string;
  pillar: Pillar;
  category: Category;
  website: string;
  pricingModel: PricingModel;
  startingPrice: string;
  freeTierDetails: string;
  deployment: DeploymentModel;
  latexSupport: CapabilitySpec;
  citationSupport: CapabilitySpec;
  mcpSupport: CapabilitySpec;
  /** 1.0–10.0 editorial rubric. Omit when no test record supports a score. */
  testedScore?: number;
  additionalLinks?: Array<{ label: string; url: string }>;
  pros: [string, string, string];
  cons: string[];
  bestFor: string;
  testedVerdict: string;
  lastVerified: string; // YYYY-MM-DD
  hasRecurringAffiliate: boolean;
  isMakerProduct?: boolean;
  featured?: boolean;
}

export interface ComparisonFaq {
  question: string;
  answer: string;
}

export interface ComparisonSpecRow {
  dimension: string;
  toolAValue: string;
  toolBValue: string;
}

export interface ComparisonPage {
  slug: string;
  title: string;
  metaDescription: string;
  pillar: Pillar;
  toolASlug: string;
  toolBSlug: string;
  summary: string;
  specRows: ComparisonSpecRow[];
  chooseAIf: string[];
  chooseBIf: string[];
  verdict: string;
  faqs: ComparisonFaq[];
  lastVerified: string;
}

export interface AnswerRecommendation {
  toolSlug: string;
  role: string;
  whyItFits: string;
  watchOut: string;
}

export interface AnswerPage {
  slug: string;
  question: string;
  metaDescription: string;
  pillar: Pillar;
  topicTag: string;
  /** Concise 40-60 word direct answer for AEO / featured snippet callout */
  directAnswer: string;
  recommendations: AnswerRecommendation[];
  selectionRubric: { step: string; detail: string }[];
  faqs: ComparisonFaq[];
  lastVerified: string;
}

export interface BestGuidePick {
  rank: number;
  toolSlug: string;
  awardLabel: string;
  whyItWon: string;
  keyLimitation: string;
  bestForLine: string;
}

export interface BestGuide {
  slug: string;
  title: string;
  shortTitle: string;
  metaDescription: string;
  pillar: Pillar;
  categoryLabel: string;
  /** Crisp 2-3 sentence editorial verdict displayed above the podium */
  testedVerdict: string;
  testingNotes: string;
  picks: BestGuidePick[];
  relatedComparisonSlugs: string[];
  relatedAnswerSlugs: string[];
  faqs: ComparisonFaq[];
  lastVerified: string;
}
