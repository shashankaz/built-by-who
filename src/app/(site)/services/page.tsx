import { cn } from "cn";

import { ContactBand } from "@/components/shared/contact-band";
import { ServicesOverview } from "@/components/shared/services-overview";
import { StartLink } from "@/components/shared/start-link";
import { PageIntro } from "@/components/ui/page-intro";
import { container, heading } from "@/components/ui/styles";

import { PriceLine } from "@/components/services/price-line";
import { ServiceList } from "@/components/services/service-list";

import { paths } from "@/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/services",
  title: "Website design and MVP development",
  description:
    "Get a website for your business, or a first version (MVP) of your product idea. See what each one includes and what we'll need from you.",
});

const ServicesPage = () => {
  return (
    <>
      <PageIntro title="We get businesses and ideas online">
        Here&apos;s what we offer, and the two ways to work with us. Both cover
        the design, the build and the launch.
      </PageIntro>

      <ServicesOverview />

      {paths.map((path) => (
        <section
          key={path.kind}
          id={path.kind}
          className="border-t border-line"
        >
          <div
            className={cn(
              container,
              "grid gap-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-24",
            )}
          >
            <div>
              <h2 className={heading}>{path.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft sm:mt-4 sm:text-lg">
                {path.intro}
              </p>
              <PriceLine price={path.price} timeline={path.timeline} />
              <div className="mt-6 sm:mt-8">
                <StartLink kind={path.kind}>{path.action}</StartLink>
              </div>
            </div>
            <div className="grid gap-8 sm:gap-10">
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
