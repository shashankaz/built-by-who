import type { Metadata } from "next";

import { cn } from "cn";

import { container, pageHeading } from "@/components/ui/styles";
import { TextLink } from "@/components/ui/text-link";

import { SiteShell } from "@/components/layout/site-shell";

export const metadata: Metadata = {
  title: "Page not found",
};

const NotFound = () => {
  return (
    <SiteShell>
      <section className={cn(container, "grow py-12 sm:py-20 lg:py-28")}>
        <h1 className={pageHeading}>There&apos;s nothing at this address</h1>
        <p className="mt-4 mb-6 max-w-[50ch] text-[1.0625rem] leading-relaxed text-ink-soft sm:mt-6 sm:mb-8 sm:text-xl">
          The link may be old, or the address may have a typo in it.
        </p>
        <TextLink href="/">Go to the home page</TextLink>
      </section>
    </SiteShell>
  );
};

export default NotFound;
