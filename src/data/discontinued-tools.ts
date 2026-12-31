// Retain dedicated pages to show a discontinued notice at existing URLs.
export const DISCONTINUED_TOOLS: Record<string, { name: string }> = {
  "uk-tenders-monitor": {
    name: "UK Tenders & Awards Monitor (Find a Tender + Contracts Finder)",
  },
  "france-company-events-monitor": {
    name: "French Company Events Monitor (BODACC)",
  },
};

export function getDiscontinuedTool(slug: string) {
  return Object.prototype.hasOwnProperty.call(DISCONTINUED_TOOLS, slug)
    ? DISCONTINUED_TOOLS[slug]
    : undefined;
}
