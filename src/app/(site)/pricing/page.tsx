import { cn } from "cn";

import { ContactBand } from "@/components/shared/contact-band";
import { CostLines } from "@/components/shared/cost-lines";
import { PageIntro } from "@/components/ui/page-intro";
import { container } from "@/components/ui/styles";

import { DetailSection } from "@/components/pricing/detail-section";
import { SampleQuote } from "@/components/pricing/sample-quote";

import { priceFactors, smaller } from "@/content";
import { getCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/pricing",
  title: "How a quote is made",
  description:
    "Who gets paid for what, what moves the price and how to make it smaller. You get a written quote, line by line, before any work starts.",
});

const PricingPage = async () => {
  const copy = await getCopy();

  return (
    <>
      <PageIntro title={copy["pricing.title"]}>
        {copy["pricing.body"]}
      </PageIntro>
      <div className={cn(container, "pb-20 sm:pb-28 lg:pb-36")}>
        <CostLines isLong />
      </div>
      <SampleQuote />
      <DetailSection
        title={copy["pricing.factors.title"]}
        body={copy["pricing.factors.body"]}
        details={priceFactors}
      />
      <DetailSection
        title={copy["pricing.smaller.title"]}
        body={copy["pricing.smaller.body"]}
        details={smaller}
      />
      <ContactBand
        title={copy["pricing.end.title"]}
        body={copy["pricing.end.body"]}
        action={copy["pricing.end.action"]}
      />
    </>
  );
};

export default PricingPage;
