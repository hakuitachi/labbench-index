import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/#directory", label: "Directory" },
  { href: "/best", label: "Best Guides" },
  { href: "/stack-finder", label: "Stack Finder" },
  { href: "/compare", label: "Comparisons" },
  { href: "/answers", label: "AEO Answers" },
  { href: "/methodology", label: "Methodology" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-surface-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-ink-950 focus-visible:rounded"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded border border-ink-950 bg-ink-950 font-mono text-xs font-bold tracking-tighter text-white transition-colors group-hover:border-indigo-600 group-hover:bg-indigo-600">
            LB
            <span
              className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-white bg-emerald-500"
              aria-hidden="true"
            />
          </span>
          <span className="flex items-baseline gap-2">
            <span className="text-base font-semibold tracking-tight text-ink-950">
              LabBench Index
            </span>
            <span className="hidden rounded border border-surface-200 bg-surface-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink-500 sm:inline-block">
              2026 ED.
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-ink-700 transition-colors hover:bg-surface-100 hover:text-ink-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/submit"
            className="inline-flex items-center gap-1.5 rounded-md border border-ink-950 bg-ink-950 px-3.5 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:border-indigo-600 hover:bg-indigo-600 sm:text-sm"
          >
            <span>Submit / Feature Your Tool</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center gap-1 overflow-x-auto border-t border-surface-200/80 bg-surface-50/90 px-4 py-2 md:hidden"
      >
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 rounded px-2.5 py-1 text-xs font-medium text-ink-700 hover:bg-white hover:text-ink-950"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
