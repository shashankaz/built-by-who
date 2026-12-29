import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";

import { cn } from "cn";

import { EnquiryProvider } from "@/components/shared/enquiry-context";
import { ClickSpark } from "@/components/ui/click-spark";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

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

const RootLayout: React.FC<LayoutProps<"/">> = ({ children }) => {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(funnelDisplay.variable, funnelSans.variable, "antialiased")}
    >
      <body className="font-sans">
        <EnquiryProvider>
          <ClickSpark
            sparkColor={["#147573", "#222222"]}
            className="flex min-h-dvh flex-col pt-18"
            style={{ height: "auto" }}
          >
            <SiteHeader />
            <main className="flex grow flex-col">{children}</main>
            <SiteFooter />
          </ClickSpark>
        </EnquiryProvider>
      </body>
    </html>
  );
};

export default RootLayout;
