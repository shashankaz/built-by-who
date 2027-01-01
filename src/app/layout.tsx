import type { Metadata, Viewport } from "next";
import { Hind, Rozha_One } from "next/font/google";

import { cn } from "cn";

import { siteDescription, siteName, siteUrl } from "@/lib/seo";

import "./globals.css";

// Both also cover Hindi, because a visitor may type their name in it. Browsers fetch those letters only when needed.
const rozha = Rozha_One({
  variable: "--font-rozha",
  subsets: ["latin"],
  weight: "400",
});

const hind = Hind({
  variable: "--font-hind",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: siteName, template: `%s | ${siteName}` },
  description: siteDescription,
};

export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: "#0a272b",
};

type RootLayoutProps = { children: React.ReactNode };

const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(rozha.variable, hind.variable, "antialiased")}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
};

export default RootLayout;
