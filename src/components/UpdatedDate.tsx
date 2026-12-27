import { formatDisplayDate } from "@/lib/content-dates";

export function UpdatedDate({
  datePublished,
  dateModified,
}: {
  datePublished: string;
  dateModified: string;
}) {
  return (
    <p className="font-mono text-xs text-ink-500">
      Published{" "}
      <time dateTime={datePublished}>{formatDisplayDate(datePublished)}</time>
      <span aria-hidden="true"> · </span>
      Updated{" "}
      <time dateTime={dateModified}>{formatDisplayDate(dateModified)}</time>
    </p>
  );
}
