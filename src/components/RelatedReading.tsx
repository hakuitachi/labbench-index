import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface RelatedReadingItem {
  href: string;
  kicker: string;
  title: string;
  summary: string;
}

export function RelatedReading({
  heading,
  items,
}: {
  heading: string;
  items: RelatedReadingItem[];
}) {
  if (!items.length) return null;

  return (
    <section aria-labelledby="related-reading-heading" className="mt-10">
      <h2
        id="related-reading-heading"
        className="text-xl font-semibold tracking-tight text-ink-950"
      >
        {heading}
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col justify-between rounded-lg border border-surface-200 bg-white p-5 transition-all hover:border-indigo-400 hover:shadow-sm"
          >
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-700">
                {item.kicker}
              </p>
              <h3 className="mt-1.5 text-base font-semibold text-ink-950 group-hover:text-indigo-600">
                {item.title}
              </h3>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-950 group-hover:text-indigo-600">
              Open page
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
