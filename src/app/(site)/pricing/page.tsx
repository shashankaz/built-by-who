import { ContactBand } from "@/components/shared/contact-band";
import { PageIntro } from "@/components/ui/page-intro";

import { DetailSection } from "@/components/pricing/detail-section";
import { PackageList } from "@/components/pricing/package-list";

import { packageOptions, packages, priceFactors } from "@/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing for websites, MVPs and automation",
  description:
    "See what each package includes, what you can add and what the price depends on. We agree the price with you before any work starts.",
});

const PricingPage = () => {
  return (
    <>
      <PageIntro title="Pick a package, then we'll talk price">
        No two projects need the same work, so we agree the price after a
        discussion. You get it in writing before any work starts.
      </PageIntro>

      <PackageList packages={packages} />

      <DetailSection
        title="Options you can add"
        intro="Add any of these to a package. We'll include them in the same price discussion."
        details={packageOptions}
      />

      <DetailSection
        title="What the price depends on"
        intro="These are the things we'll ask about before we give you a price."
        details={priceFactors}
      />

      <ContactBand
        title="Want a price for your project?"
        body="Tap through a few quick questions, and we'll reply to talk it over."
        action="Discuss my project"
      />
    </>
  );
};

export default PricingPage;
