import type { Metadata } from "next";

export const siteName = "Build by Who";
export const siteUrl = process.env.SITE_URL?.replace(/\/+$/, "") || undefined;

export const siteDescription =
  "Type your business name and watch your shop open. We design and build websites, online stores, apps, automations and calling agents, and explain what every rupee is for.";

export const homeTitle =
  "Build by Who | Websites, stores, apps, automations and calling agents";

const shareImage = {
  url: "/share.jpg",
  width: 1200,
  height: 630,
  alt: "A lit shop on an evening street. The board above it says: Your name here",
};

type PageDetails = {
  path: string;
  title: string;
  description: string;
  isIndexed?: boolean;
};

export const pageMetadata = ({
  path,
  title,
  description,
  isIndexed = true,
}: PageDetails): Metadata => ({
  title: path === "/" ? { absolute: title } : title,
  description,
  alternates: siteUrl ? { canonical: path } : undefined,
  robots: isIndexed ? undefined : { index: false },
  openGraph: {
    type: "website",
    siteName,
    title,
    description,
    url: siteUrl ? path : undefined,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image" },
});
