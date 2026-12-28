import { Check, Cloud, Laptop, Layers, Minus, Sparkles } from "lucide-react";
import type { DeploymentModel, Pillar, PricingModel } from "@/types/directory";

export function ScoreBadge({
  score,
  size = "sm",
}: {
  score?: number;
  size?: "sm" | "md" | "lg";
}) {
  if (typeof score !== "number") {
    return null;
  }
  const tone =
    score >= 8.8
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : score >= 7.8
        ? "border-indigo-200 bg-indigo-50 text-indigo-800"
        : "border-surface-200 bg-surface-100 text-ink-700";

  const sizing =
    size === "lg"
      ? "px-3 py-1 text-sm font-semibold"
      : size === "md"
        ? "px-2.5 py-0.5 text-xs font-semibold"
        : "px-2 py-0.5 text-xs font-semibold";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded border font-mono tabular-nums tracking-tight ${tone} ${sizing}`}
      title={`LabBench editorial tested score: ${score.toFixed(1)} out of 10`}
    >
      <span>{score.toFixed(1)}</span>
      <span className="opacity-60">/10</span>
    </span>
  );
}

export function PricingBadge({
  pricingModel,
  startingPrice,
}: {
  pricingModel: PricingModel;
  startingPrice?: string;
}) {
  const tone =
    pricingModel === "Free" || pricingModel === "Open Source"
      ? "border-emerald-200 bg-emerald-50/80 text-emerald-800"
      : pricingModel === "Freemium"
        ? "border-indigo-200 bg-indigo-50/70 text-indigo-800"
        : "border-surface-200 bg-surface-100 text-ink-700";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[11px] font-medium ${tone}`}
    >
      <span>{pricingModel}</span>
      {startingPrice ? (
        <span className="border-l border-current/20 pl-1.5 opacity-85">
          {startingPrice}
        </span>
      ) : null}
    </span>
  );
}

export function DeploymentBadge({
  deployment,
}: {
  deployment: DeploymentModel;
}) {
  const Icon =
    deployment === "Cloud"
      ? Cloud
      : deployment === "Local"
        ? Laptop
        : Layers;

  return (
    <span className="inline-flex items-center gap-1 rounded border border-surface-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-ink-700">
      <Icon className="h-3 w-3 text-ink-500" aria-hidden="true" />
      <span>{deployment}</span>
    </span>
  );
}

export function CapabilityPill({
  label,
  supported,
  note,
}: {
  label: "LaTeX" | "Citation" | "MCP";
  supported: boolean;
  note?: string;
}) {
  return (
    <span
      title={note ? `${label}: ${note}` : `${label}: ${supported ? "Supported" : "Not supported"}`}
      className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[11px] font-medium ${
        supported
          ? "border-emerald-200/90 bg-emerald-50/60 text-emerald-800"
          : "border-surface-200 bg-surface-50 text-ink-500/75"
      }`}
    >
      {supported ? (
        <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
      ) : (
        <Minus className="h-3 w-3 text-ink-500/60" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  );
}

export function SponsoredBadge({ label = "Sponsored" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded border border-amber-300/80 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-900">
      {label}
    </span>
  );
}

export function FeaturedBadge({ label = "Featured" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-800">
      <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function PillarBadge({ pillar }: { pillar: Pillar }) {
  const isStem = pillar === "stem";
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
        isStem
          ? "border-emerald-200 bg-emerald-50/70 text-emerald-800"
          : "border-indigo-200 bg-indigo-50/70 text-indigo-800"
      }`}
    >
      {isStem ? "STEM & Research" : "Developer & MCP"}
    </span>
  );
}
