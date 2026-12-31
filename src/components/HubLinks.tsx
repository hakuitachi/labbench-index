import Link from "next/link";

const HUBS = [
  {
    href: "/best",
    label: "Best-of-2026 guides",
    note: "Ranked shortlists for literature review, LaTeX, scraping, and coding agents.",
  },
  {
    href: "/answers",
    label: "AEO workflow answers",
    note: "Direct answers for citation checks, Markdown export, and MCP setup.",
  },
  {
    href: "/compare",
    label: "X vs Y comparisons",
    note: "Head-to-head specs for tools that solve the same research or developer job.",
  },
  {
    href: "/stack-finder",
    label: "Stack Finder",
    note: "Match a workflow, budget, and privacy constraint to a matching tool stack.",
  },
] as const;

export function HubLinks({
  current,
  heading = "Related directory indexes",
}: {
  current?: string;
  heading?: string;
}) {
  const items = HUBS.filter((item) => item.href !== current);
  return (
    <section aria-labelledby="hub-links-heading" className="mt-10">
      <h2
        id="hub-links-heading"
        className="text-xl font-semibold tracking-tight text-ink-950"
      >
        {heading}
      </h2>
      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex h-full flex-col rounded-lg border border-surface-200 bg-white p-4 transition-colors hover:border-indigo-400"
            >
              <span className="text-sm font-semibold text-ink-950">
                {item.label}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-ink-700">
                {item.note}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
