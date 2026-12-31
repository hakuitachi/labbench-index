import { SITE } from "@/config/site";
import { ALL_CATEGORIES, ANSWERS, BEST_GUIDES, COMPARISONS, TOOLS } from "@/data";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.tagline}`,
    "",
    SITE.description,
    "",
    `- Canonical URL: ${SITE.url}`,
    `- Information dated: ${SITE.lastVerified}`,
    `- Contact: ${SITE.contactEmail}`,
    `- Editorial Policy: ${SITE.url}/methodology`,
    "",
    "## Core Routes",
    "",
    `- [Directory Home](${SITE.url}/): Interactive directory of ${TOOLS.length} STEM & Developer AI/MCP tools; pricing and free-tier limits compiled from official sources`,
    `- [Best-of-2026 Roundup Guides](${SITE.url}/best): ${BEST_GUIDES.length} ranked buying guides with spec matrices`,
    `- [Interactive AI Research & Dev Stack Finder](${SITE.url}/stack-finder): 3-step interactive stack recommender with Markdown export`,
    `- [X vs Y Comparisons](${SITE.url}/compare): ${COMPARISONS.length} head-to-head spec comparisons`,
    `- [AEO Workflow Answers](${SITE.url}/answers): ${ANSWERS.length} concise 40-60 word workflow answers with tool rubrics`,
    `- [Scoring Methodology & FTC Disclosure](${SITE.url}/methodology): 5-dimension 1-10 rubric & sponsorship policy`,
    `- [Submit or Feature a Tool](${SITE.url}/submit): Free community queue, $49 Featured Listing, $99 Homepage Sponsor`,
    `- [XML Sitemap](${SITE.url}/sitemap.xml)`,
    "",
    `## Best-of-2026 Roundup Guides (${BEST_GUIDES.length})`,
    "",
    ...BEST_GUIDES.map(
      (g) => `- [${g.title}](${SITE.url}/best/${g.slug}): ${g.testedVerdict}`,
    ),
    "",
    `## X vs Y Comparisons (${COMPARISONS.length})`,
    "",
    ...COMPARISONS.map(
      (c) => `- [${c.title}](${SITE.url}/compare/${c.slug}): ${c.summary}`,
    ),
    "",
    `## AEO Scenario Answers (${ANSWERS.length})`,
    "",
    ...ANSWERS.map(
      (a) =>
        `- [${a.question}](${SITE.url}/answers/${a.slug}): ${a.directAnswer}`,
    ),
    "",
    `## Tools by Category (${TOOLS.length})`,
    "",
  ];

  for (const category of ALL_CATEGORIES) {
    const toolsInCategory = TOOLS.filter((t) => t.category === category);
    if (toolsInCategory.length === 0) continue;
    lines.push(`### ${category} (${toolsInCategory.length})`);
    lines.push("");
    for (const tool of toolsInCategory) {
      const caps = [
        tool.latexSupport.supported ? "LaTeX" : null,
        tool.citationSupport.supported ? "Citation" : null,
        tool.mcpSupport.supported ? "MCP" : null,
      ]
        .filter(Boolean)
        .join(", ");
      const capText = caps ? ` | Caps: ${caps}` : "";
      lines.push(
        `- [${tool.name}](${SITE.url}/tools/${tool.slug}) (${typeof tool.testedScore === "number" ? `${tool.testedScore.toFixed(1)}/10 | ` : ""}${tool.pricingModel}, ${tool.startingPrice} | ${tool.deployment}${capText}): ${tool.tagline}`,
      );
    }
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
