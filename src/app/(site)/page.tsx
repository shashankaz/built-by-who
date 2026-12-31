import { cn } from "cn";

import { ContactBand } from "@/components/shared/contact-band";
import { JsonLd } from "@/components/shared/json-ld";
import { ProjectGrid } from "@/components/shared/project-grid";
import { ServicesOverview } from "@/components/shared/services-overview";
import { StartLink } from "@/components/shared/start-link";
import { Button } from "@/components/ui/button";
import { RotatingText } from "@/components/ui/rotating-text";
import { container, heading, pageHeading } from "@/components/ui/styles";
import { TextLink } from "@/components/ui/text-link";

import { HeroRibbon } from "@/components/home/hero-ribbon";
import { MessageBoard } from "@/components/home/message-board";

import { paths, steps, thingsWeBuild } from "@/content";
import { getWork } from "@/lib/projects";
import { pageMetadata, siteDescription, siteName, siteUrl } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "Websites and MVPs, built and launched | Build by Who",
  description: siteDescription,
});

const HomePage = async () => {
  const { projects, showWork } = await getWork();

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
            }}
          />
          <JsonLd data={{ "@type": "WebSite", name: siteName, url: siteUrl }} />
        </>
      )}
      <section className="overflow-hidden">
        <div
          className={cn(
            container,
            "flex flex-col items-center pt-8 text-center sm:pt-24 lg:pt-28",
          )}
        >
          <p className="text-base text-accent-deep sm:text-xl">
            For small businesses and founders
          </p>
          <h1 className={cn(pageHeading, "mt-3 sm:mt-5 lg:text-7xl")}>
            <span className="md:block">Your website or first product,</span>{" "}
            <span className="md:block">
              built and <span className="text-accent">launched</span>
            </span>
          </h1>
          <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-relaxed text-balance text-ink-soft sm:mt-7 sm:text-xl">
            Tell us about your business or your idea. We design it, build it and
            put it online. You don&apos;t need to know anything technical.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4">
            <StartLink>Start a project</StartLink>
            <Button href="/services" variant="secondary">
              View services
            </Button>
          </div>
        </div>
        <div className="relative isolate pt-12 pb-14 sm:pt-20 sm:pb-24 lg:pb-28">
          <HeroRibbon />
          <div className={container}>
            <MessageBoard />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={cn(container, "py-14 sm:py-20 lg:py-28")}>
          <h2 className={heading}>Which one sounds like you?</h2>
          <div className="mt-8 grid gap-10 sm:mt-12 sm:gap-14 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
            {paths.map((path) => (
              <div
                key={path.kind}
                className="flex flex-col items-start md:first:pr-10 md:last:pl-10 lg:first:pr-16 lg:last:pl-16"
              >
                <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                  {path.title}
                </h3>
                <p className="mt-2 mb-4 grow text-base leading-relaxed text-ink-soft sm:mt-3 sm:mb-6 sm:text-lg">
                  {path.intro}
                </p>
                <TextLink href={`/services#${path.kind}`}>
                  {path.kind === "website"
                    ? "See what a website includes"
                    : "See what an MVP includes"}
                </TextLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesOverview>
        <TextLink href="/services">See our services</TextLink>
      </ServicesOverview>

      {showWork && (
        <section className="border-t border-line">
          <div className={cn(container, "py-14 sm:py-20 lg:py-28")}>
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 sm:mb-12 sm:gap-y-4">
              <h2 className={heading}>Things we&apos;ve built</h2>
              <TextLink href="/work">See all our work</TextLink>
            </div>
            <ProjectGrid projects={projects.slice(0, 2)} />
          </div>
        </section>
      )}

      <section className="border-t border-line">
        <div className={cn(container, "py-14 sm:py-20 lg:py-28")}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 sm:gap-y-4">
            <h2 className={heading}>From first message to launch</h2>
            <TextLink href="/process">See how it goes</TextLink>
          </div>
          <ol className="mt-8 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 lg:block">
                <span className="font-display text-2xl leading-none font-semibold text-accent sm:text-3xl">
                  {index + 1}
                </span>
                <h3 className="font-display text-lg leading-snug font-semibold tracking-tight sm:text-xl lg:mt-4">
                  {step.title}
                </h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactBand
        title={
          <>
            Let&apos;s build your{" "}
            <span className="mt-2 block lg:mt-0 lg:inline">
              <RotatingText
                texts={thingsWeBuild}
                label="website or first product"
              />
            </span>
          </>
        }
      />
    </>
  );
};

export default HomePage;
