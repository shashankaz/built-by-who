import { cn } from "cn";

import { CostLines } from "@/components/shared/cost-lines";
import { JsonLd } from "@/components/shared/json-ld";
import { container, heading, lead } from "@/components/ui/styles";
import { TextLink } from "@/components/ui/text-link";

import { FourBoards } from "@/components/home/four-boards";
import { YourShop } from "@/components/home/shop/your-shop";
import { StreetWalk } from "@/components/home/street/street-walk";

import { services } from "@/content";
import { getCopy } from "@/lib/content";
import {
  homeTitle,
  pageMetadata,
  siteDescription,
  siteName,
  siteUrl,
} from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: homeTitle,
  description: siteDescription,
});

const section = "py-20 sm:py-28 lg:py-36";

const HomePage = async () => {
  const copy = await getCopy();

  return (
    <>
      {siteUrl && (
        <>
          <JsonLd
            data={{
              "@type": "Organization",
              name: siteName,
              url: siteUrl,
              logo: new URL("/apple-icon.png", siteUrl).href,
              description: siteDescription,
              makesOffer: services.map(({ title, line }) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: title,
                  description: line,
                },
              })),
            }}
          />
          <JsonLd data={{ "@type": "WebSite", name: siteName, url: siteUrl }} />
        </>
      )}

      <YourShop />
      <StreetWalk
        title={copy["home.work.title"]}
        body={copy["home.work.body"]}
        link={copy["home.work.link"]}
      />

      <section>
        <div
          className={cn(
            container,
            section,
            "grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-24",
          )}
        >
          <div>
            <h2 className={cn(heading, "max-w-[12ch]")}>
              {copy["home.cost.title"]}
            </h2>
            <p className={cn(lead, "mt-5 max-w-[44ch] text-ink-soft")}>
              {copy["home.cost.body"]}
            </p>
            <div className="mt-7">
              <TextLink href="/pricing">{copy["home.cost.link"]}</TextLink>
            </div>
          </div>
          <CostLines />
        </div>
      </section>

      <section className="bg-canvas-deep">
        <div className={cn(container, section)}>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 sm:mb-16">
            <h2 className={heading}>{copy["home.process.title"]}</h2>
            <TextLink href="/process">{copy["home.process.link"]}</TextLink>
          </div>
          <FourBoards />
          <p className={cn(lead, "mt-16 max-w-[52ch] sm:mt-20")}>
            {copy["home.team.short"]}{" "}
            <span className="whitespace-nowrap">
              <TextLink href="/about">{copy["home.team.link"]}</TextLink>
            </span>
          </p>
        </div>
      </section>
    </>
  );
};

export default HomePage;
