import type { Metadata } from "next";

export const siteName = "Build by Who";
export const siteUrl = process.env.SITE_URL?.replace(/\/+$/, "") || undefined;

export const siteDescription =
  "We design, build and launch websites for small businesses and first versions (MVPs) of new products. No technical knowledge needed.";

const shareImage = {
  url: "/share.jpg",
  width: 1200,
  height: 630,
  alt: "Build by Who: your website or first product, built and launched",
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
