import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";

import { cn } from "cn";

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
  title: {
    default: "Built by Who | Websites and first products, built and launched",
    template: "%s | Built by Who",
  },
  description:
    "We design, build and launch websites for businesses and first versions of new products. No technical knowledge needed.",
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
