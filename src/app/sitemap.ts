import type { MetadataRoute } from "next";

import { fallbackWork } from "@/content/work";
import { getPublishedWork } from "@/lib/projects";
import { siteUrl } from "@/lib/seo";
import { footerLinks } from "@/site";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  if (!siteUrl) return [];

  const work = await getPublishedWork().catch(() => fallbackWork);
  const paths = [
    "",
    ...footerLinks.map(({ href }) => href),
    ...work.map(({ slug }) => `/work/${slug}`),
    "/contact",
  ];

  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
};

export default sitemap;
