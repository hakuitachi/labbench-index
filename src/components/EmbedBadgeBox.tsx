"use client";

import { useState } from "react";
import { Check, Code2, Copy, FileText } from "lucide-react";
import { SITE } from "@/config/site";

type BadgeTheme = "light" | "dark";
type CopyKind = "html" | "markdown";

export function EmbedBadgeBox({
  slug,
  toolName,
  hasTestedScore = true,
}: {
  slug: string;
  toolName: string;
  hasTestedScore?: boolean;
}) {
  const [theme, setTheme] = useState<BadgeTheme>("light");
  const [copied, setCopied] = useState<CopyKind | null>(null);

  const toolUrl = `${SITE.url}/tools/${slug}`;
  const badgeUrl = `${SITE.url}/badges/featured-${theme}.svg`;
  const alt = "Featured on LabBench Index — Tested STEM & MCP AI Directory";

  const htmlSnippet = `<a href="${toolUrl}" target="_blank" rel="noopener"><img src="${badgeUrl}" alt="${alt}" width="240" height="52" /></a>`;
  const markdownSnippet = `[![Featured on LabBench Index](${badgeUrl})](${toolUrl})`;

  const copyText = async (text: string, kind: CopyKind) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(kind);
    window.setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section
      aria-labelledby="embed-badge-heading"
      className="mt-10 overflow-hidden rounded-lg border border-surface-200 bg-white shadow-sm"
    >
      <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-[minmax(0,1fr)_280px] md:items-start">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
            For Tool Makers
          </p>
          <h2
            id="embed-badge-heading"
            className="mt-1 text-xl font-semibold tracking-tight text-ink-950"
          >
            Embed Your LabBench Badge
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-700">
            Is {toolName} your product? Add this crisp &ldquo;Featured on
            LabBench Index&rdquo; badge to your website, docs, or GitHub README
            and link it straight back to this{" "}
            {hasTestedScore ? "tested profile" : "profile"}.
          </p>

          <div
            role="group"
            aria-label="Badge theme"
            className="mt-4 inline-flex rounded-md border border-surface-200 bg-surface-50 p-0.5"
          >
            {(["light", "dark"] as BadgeTheme[]).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={theme === option}
                onClick={() => setTheme(option)}
                className={`rounded px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                  theme === option
                    ? "bg-ink-950 text-white"
                    : "text-ink-700 hover:text-ink-950"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  HTML
                </span>
                <button
                  type="button"
                  onClick={() => copyText(htmlSnippet, "html")}
                  className="inline-flex items-center gap-1.5 rounded-md border border-ink-950 bg-ink-950 px-3 py-1.5 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-indigo-600"
                >
                  {copied === "html" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy HTML
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-1.5 overflow-x-auto rounded-md border border-surface-200 bg-surface-50 p-3 font-mono text-[11px] leading-relaxed text-ink-700">
                <code>{htmlSnippet}</code>
              </pre>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Markdown
                </span>
                <button
                  type="button"
                  onClick={() => copyText(markdownSnippet, "markdown")}
                  className="inline-flex items-center gap-1.5 rounded-md border border-surface-200 bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-ink-950 transition-colors hover:border-indigo-400 hover:text-indigo-600"
                >
                  {copied === "markdown" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Markdown
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-1.5 overflow-x-auto rounded-md border border-surface-200 bg-surface-50 p-3 font-mono text-[11px] leading-relaxed text-ink-700">
                <code>{markdownSnippet}</code>
              </pre>
            </div>
          </div>
        </div>

        <div
          className={`flex min-h-[140px] items-center justify-center rounded-lg border p-5 ${
            theme === "dark"
              ? "border-slate-700 bg-slate-900"
              : "border-surface-200 bg-surface-50"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/badges/featured-${theme}.svg`}
            alt={`${alt} (${theme} badge preview)`}
            width={240}
            height={52}
            className="h-auto w-[240px] max-w-full"
          />
        </div>
      </div>
    </section>
  );
}
