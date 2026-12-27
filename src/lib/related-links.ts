import {
  ANSWERS,
  BEST_GUIDES,
  COMPARISONS,
  getAnswerBySlug,
  getBestGuideBySlug,
  getComparisonBySlug,
} from "@/data";
import type { AnswerPage, BestGuide, ComparisonPage } from "@/types/directory";

export function getBestGuidesForTool(toolSlug: string, limit = 3): BestGuide[] {
  return BEST_GUIDES.filter((guide) =>
    guide.picks.some((pick) => pick.toolSlug === toolSlug),
  ).slice(0, limit);
}

export function getAnswersForTool(toolSlug: string, limit = 3): AnswerPage[] {
  return ANSWERS.filter((answer) =>
    answer.recommendations.some((rec) => rec.toolSlug === toolSlug),
  ).slice(0, limit);
}

export function getBestGuidesForAnswer(answerSlug: string, limit = 3): BestGuide[] {
  const answer = getAnswerBySlug(answerSlug);
  if (!answer) return [];

  const explicit = BEST_GUIDES.filter((guide) =>
    guide.relatedAnswerSlugs.includes(answerSlug),
  );
  if (explicit.length >= limit) return explicit.slice(0, limit);

  const recommended = new Set(answer.recommendations.map((rec) => rec.toolSlug));
  const overlapping = BEST_GUIDES.filter(
    (guide) =>
      !explicit.some((item) => item.slug === guide.slug) &&
      guide.picks.some((pick) => recommended.has(pick.toolSlug)),
  );

  return [...explicit, ...overlapping].slice(0, limit);
}

export function getRelatedAnswers(answerSlug: string, limit = 3): AnswerPage[] {
  const answer = getAnswerBySlug(answerSlug);
  if (!answer) return [];

  const recommended = new Set(answer.recommendations.map((rec) => rec.toolSlug));
  const scored = ANSWERS.filter((candidate) => candidate.slug !== answerSlug)
    .map((candidate) => {
      const overlap = candidate.recommendations.filter((rec) =>
        recommended.has(rec.toolSlug),
      ).length;
      const sameTopic = candidate.topicTag === answer.topicTag ? 1 : 0;
      const samePillar = candidate.pillar === answer.pillar ? 1 : 0;
      return { candidate, score: overlap * 3 + sameTopic * 2 + samePillar };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.candidate.slug.localeCompare(b.candidate.slug));

  const picked = scored.slice(0, limit).map((item) => item.candidate);
  if (picked.length >= limit) return picked;

  const index = ANSWERS.findIndex((item) => item.slug === answerSlug);
  const neighbors: AnswerPage[] = [];
  if (ANSWERS.length > 1 && index >= 0) {
    neighbors.push(ANSWERS[(index + 1) % ANSWERS.length]);
    neighbors.push(ANSWERS[(index - 1 + ANSWERS.length) % ANSWERS.length]);
  }

  const seen = new Set(picked.map((item) => item.slug));
  for (const neighbor of neighbors) {
    if (neighbor.slug !== answerSlug && !seen.has(neighbor.slug)) {
      picked.push(neighbor);
      seen.add(neighbor.slug);
    }
    if (picked.length >= limit) break;
  }
  return picked;
}

export function getBestGuidesForComparison(
  comparisonSlug: string,
  limit = 3,
): BestGuide[] {
  const comparison = getComparisonBySlug(comparisonSlug);
  if (!comparison) return [];

  const explicit = BEST_GUIDES.filter((guide) =>
    guide.relatedComparisonSlugs.includes(comparisonSlug),
  );
  if (explicit.length >= limit) return explicit.slice(0, limit);

  const overlapping = BEST_GUIDES.filter(
    (guide) =>
      !explicit.some((item) => item.slug === guide.slug) &&
      guide.picks.some(
        (pick) =>
          pick.toolSlug === comparison.toolASlug ||
          pick.toolSlug === comparison.toolBSlug,
      ),
  );

  return [...explicit, ...overlapping].slice(0, limit);
}

export function getAnswersForComparison(
  comparisonSlug: string,
  limit = 3,
): AnswerPage[] {
  const comparison = getComparisonBySlug(comparisonSlug);
  if (!comparison) return [];

  return ANSWERS.filter((answer) => {
    const slugs = new Set(answer.recommendations.map((rec) => rec.toolSlug));
    return slugs.has(comparison.toolASlug) || slugs.has(comparison.toolBSlug);
  }).slice(0, limit);
}

export function getRelatedBestGuides(guideSlug: string, limit = 3): BestGuide[] {
  const guide = getBestGuideBySlug(guideSlug);
  if (!guide) return [];

  const index = BEST_GUIDES.findIndex((item) => item.slug === guideSlug);
  const neighbors: BestGuide[] = [];
  if (BEST_GUIDES.length > 1 && index >= 0) {
    neighbors.push(BEST_GUIDES[(index + 1) % BEST_GUIDES.length]);
    neighbors.push(BEST_GUIDES[(index - 1 + BEST_GUIDES.length) % BEST_GUIDES.length]);
  }

  const sameCategory = BEST_GUIDES.filter(
    (candidate) =>
      candidate.slug !== guideSlug &&
      candidate.categoryLabel === guide.categoryLabel &&
      !neighbors.some((item) => item.slug === candidate.slug),
  );

  return [...neighbors, ...sameCategory].slice(0, limit);
}

export function getComparisonsForAnswer(
  answerSlug: string,
  limit = 2,
): ComparisonPage[] {
  const answer = getAnswerBySlug(answerSlug);
  if (!answer) return [];
  const recommended = new Set(answer.recommendations.map((rec) => rec.toolSlug));
  return COMPARISONS.filter(
    (comparison) =>
      recommended.has(comparison.toolASlug) || recommended.has(comparison.toolBSlug),
  ).slice(0, limit);
}
