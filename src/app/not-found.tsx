import type { Metadata } from "next";

import { cn } from "cn";

import { container, lead, pageHeading } from "@/components/ui/styles";
import { TextLink } from "@/components/ui/text-link";

import { SiteShell } from "@/components/layout/site-shell";

export const metadata: Metadata = {
  title: "Page not found",
};

const NotFound = () => {
  return (
    <SiteShell>
      <section className={cn(container, "grow py-20 sm:py-28 lg:py-40")}>
        <h1 className={cn(pageHeading, "max-w-[10ch]")}>This shop has moved</h1>
        <p className={cn(lead, "mt-6 mb-8 max-w-[46ch] text-ink-soft")}>
          The link may be old, or there may be a typo in the address.
        </p>
        <TextLink href="/">Back to the street</TextLink>
      </section>
    </SiteShell>
  );
};

export default NotFound;
