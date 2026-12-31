import type { MetadataRoute } from "next";

import { getWork } from "@/lib/projects";
import { siteUrl } from "@/lib/seo";
import { getTools } from "@/lib/tools";

const workPage: MetadataRoute.Sitemap = [
  {
    url: `${siteUrl}/work`,
    changeFrequency: "weekly",
    priority: 0.8,
  },
];

const toolsPage: MetadataRoute.Sitemap = [
  {
    url: `${siteUrl}/tools`,
    changeFrequency: "weekly",
    priority: 0.7,
  },
];

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  if (!siteUrl) return [];

  const [{ showWork }, { showTools }] = await Promise.all([
    getWork(),
    getTools(),
  ]);

  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/services`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...(showWork ? workPage : []),
    ...(showTools ? toolsPage : []),
    {
      url: `${siteUrl}/pricing`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/process`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/questions`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];
};

export default sitemap;
