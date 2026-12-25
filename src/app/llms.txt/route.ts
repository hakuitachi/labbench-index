import { SITE } from "@/config/site";
import { ALL_CATEGORIES, ANSWERS, COMPARISONS, TOOLS } from "@/data";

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
    `- Last Verified: ${SITE.lastVerified}`,
    `- Contact: ${SITE.contactEmail}`,
    `- Editorial Policy: ${SITE.url}/methodology`,
    "",
    "## Core Routes",
    "",
    `- [Directory Home](${SITE.url}/): Interactive directory of ${TOOLS.length} verified STEM & Developer AI/MCP tools`,
    `- [X vs Y Comparisons](${SITE.url}/compare): ${COMPARISONS.length} head-to-head spec comparisons`,
    `- [AEO Workflow Answers](${SITE.url}/answers): ${ANSWERS.length} concise 40-60 word workflow answers with tested rubrics`,
    `- [Scoring Methodology & FTC Disclosure](${SITE.url}/methodology): 5-dimension 1-10 rubric & sponsorship policy`,
    `- [Submit or Feature a Tool](${SITE.url}/submit): Free community queue, $49 Featured Listing, $99 Homepage Sponsor`,
    `- [XML Sitemap](${SITE.url}/sitemap.xml)`,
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
    `## Verified Tools by Category (${TOOLS.length})`,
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
        `- [${tool.name}](${SITE.url}/tools/${tool.slug}) (${tool.testedScore.toFixed(1)}/10 | ${tool.pricingModel}, ${tool.startingPrice} | ${tool.deployment}${capText}): ${tool.tagline}`,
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
