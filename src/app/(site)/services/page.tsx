import type { Metadata } from "next";

import { cn } from "cn";

import { ContactBand } from "@/components/shared/contact-band";
import { StartLink } from "@/components/shared/start-link";
import { PageIntro } from "@/components/ui/page-intro";
import { container, heading } from "@/components/ui/styles";

import { PriceLine } from "@/components/services/price-line";
import { ServiceList } from "@/components/services/service-list";

import { paths } from "@/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites for businesses that need to be online, and first versions of new products for people with an idea.",
};

const ServicesPage = () => {
  return (
    <>
      <PageIntro title="We get businesses and ideas online">
        There are two ways to work with us. Both cover the design, the build and
        the launch.
      </PageIntro>

      {paths.map((path) => (
        <section
          key={path.kind}
          id={path.kind}
          className="border-t border-line"
        >
          <div
            className={cn(
              container,
              "grid gap-12 py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-24",
            )}
          >
            <div>
              <h2 className={heading}>{path.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                {path.intro}
              </p>
              <PriceLine price={path.price} timeline={path.timeline} />
              <div className="mt-8">
                <StartLink kind={path.kind}>{path.action}</StartLink>
              </div>
            </div>
            <div className="grid gap-10">
              <ServiceList title="What you get" items={path.includes} />
              <ServiceList
                title="What we'll need from you"
                items={path.needs}
              />
            </div>
          </div>
        </section>
      ))}

      <ContactBand
        title="Not sure which one you need?"
        body="Tap through a few quick questions, and we'll suggest one."
        action="Help me choose"
        kind="unsure"
      />
    </>
  );
};

export default ServicesPage;
