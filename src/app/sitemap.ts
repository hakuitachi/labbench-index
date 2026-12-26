import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { ANSWERS, BEST_GUIDES, COMPARISONS, TOOLS } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url;
  const lastModified = new Date(SITE.lastVerified);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/best`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/stack-finder`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/answers`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/methodology`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/submit`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const toolRoutes: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: new Date(tool.lastVerified),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = COMPARISONS.map(
    (comparison) => ({
      url: `${baseUrl}/compare/${comparison.slug}`,
      lastModified: new Date(comparison.lastVerified),
      changeFrequency: "monthly",
      priority: 0.85,
    }),
  );

  const answerRoutes: MetadataRoute.Sitemap = ANSWERS.map((answer) => ({
    url: `${baseUrl}/answers/${answer.slug}`,
    lastModified: new Date(answer.lastVerified),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const bestGuideRoutes: MetadataRoute.Sitemap = BEST_GUIDES.map((guide) => ({
    url: `${baseUrl}/best/${guide.slug}`,
    lastModified: new Date(guide.lastVerified),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [
    ...staticRoutes,
    ...bestGuideRoutes,
    ...toolRoutes,
    ...comparisonRoutes,
    ...answerRoutes,
  ];
}
