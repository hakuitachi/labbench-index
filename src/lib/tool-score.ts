import type { ToolEntry } from "@/types/directory";

export function hasTestedScore(
  tool: Pick<ToolEntry, "testedScore">,
): tool is Pick<ToolEntry, "testedScore"> & { testedScore: number } {
  return typeof tool.testedScore === "number";
}

export function testedScoreOrFloor(tool: Pick<ToolEntry, "testedScore">): number {
  return typeof tool.testedScore === "number" ? tool.testedScore : -1;
}

export function formatScoreLabel(tool: Pick<ToolEntry, "testedScore">): string | null {
  return typeof tool.testedScore === "number"
    ? `${tool.testedScore.toFixed(1)}/10`
    : null;
}
