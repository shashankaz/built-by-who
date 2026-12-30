import type { MetadataRoute } from "next";

import { getWork } from "@/lib/projects";
import { siteUrl } from "@/lib/seo";

const workPage: MetadataRoute.Sitemap = [
  {
    url: `${siteUrl}/work`,
    changeFrequency: "weekly",
    priority: 0.8,
  },
];

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  if (!siteUrl) return [];

  const { showWork } = await getWork();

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
