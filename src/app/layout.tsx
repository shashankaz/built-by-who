import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";

import { cn } from "cn";

import { siteDescription, siteName, siteUrl } from "@/lib/seo";

import "./globals.css";

const funnelDisplay = Funnel_Display({
  variable: "--font-funnel-display",
  subsets: ["latin"],
});

const funnelSans = Funnel_Sans({
  variable: "--font-funnel-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: siteName, template: `%s | ${siteName}` },
  description: siteDescription,
};

export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: "#f3efe0",
};

type RootLayoutProps = { children: React.ReactNode };

const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(funnelDisplay.variable, funnelSans.variable, "antialiased")}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
};

export default RootLayout;
