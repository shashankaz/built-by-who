import type { MetadataRoute } from "next";

import { sites } from "@/content/work";
import { siteUrl } from "@/lib/seo";
import { footerLinks } from "@/site";

const paths = [
  "",
  ...footerLinks.map(({ href }) => href),
  ...sites.map(({ slug }) => `/work/${slug}`),
  "/contact",
];

const sitemap = (): MetadataRoute.Sitemap =>
  siteUrl ? paths.map((path) => ({ url: `${siteUrl}${path}` })) : [];

export default sitemap;
