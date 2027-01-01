import { cn } from "cn";

import { ContactBand } from "@/components/shared/contact-band";
import { ServicesOverview } from "@/components/shared/services-overview";
import { StartLink } from "@/components/shared/start-link";
import { PageIntro } from "@/components/ui/page-intro";
import { container, heading, lead } from "@/components/ui/styles";

import { AppDemo } from "@/components/services/demos/app-demo";
import { CallDemo } from "@/components/services/demos/call-demo";
import { FlowDemo } from "@/components/services/demos/flow-demo";
import { SpeedDemo } from "@/components/services/demos/speed-demo";
import { StoreDemo } from "@/components/services/demos/store-demo";

import { services, servicesText, type Service } from "@/content";
import { getCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/services",
  title: "Websites, online stores, apps, automations and calling agents",
  description:
    "Five kinds of work: what you get, what we need from you, and a small example of each to try.",
});

const demos: Record<Service["kind"], React.ReactNode> = {
  website: <SpeedDemo />,
  store: <StoreDemo />,
  product: <AppDemo />,
  automation: <FlowDemo />,
  calls: <CallDemo />,
};

const lists = [
  { title: servicesText.includes, of: "includes" },
  { title: servicesText.needs, of: "needs" },
] as const;

const ServicesPage = async () => {
  const copy = await getCopy();

  return (
    <>
      <PageIntro title={copy["services.title"]}>
        {copy["services.body"]}
      </PageIntro>

      {services.map((service) => (
        <section
          key={service.kind}
          id={service.kind}
          className="scroll-mt-16 border-t border-line"
        >
          <div
            className={cn(
              container,
              "grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:py-28",
            )}
          >
            <div>
              <h2 className={heading}>{service.title}</h2>
              <p className={cn(lead, "mt-3 max-w-[40ch] text-ink-soft")}>
                {service.line}
              </p>
              <div className="mt-9 grid gap-9 sm:grid-cols-2 sm:gap-10">
                {lists.map(({ title, of }) => (
                  <div key={of}>
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <ul className="mt-2 divide-y divide-line border-y border-line">
                      {service[of].map((item) => (
                        <li key={item} className="py-2.5 leading-snug">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-9">
                <StartLink kind={service.kind}>{service.action}</StartLink>
              </div>
            </div>
            <div className="lg:sticky lg:top-24 lg:self-start">
              {demos[service.kind]}
            </div>
          </div>
        </section>
      ))}

      <ServicesOverview />

      <ContactBand
        title={copy["services.end.title"]}
        body={copy["services.end.body"]}
        action={copy["services.end.action"]}
        kind="unsure"
      />
    </>
  );
};

export default ServicesPage;
