import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { container, heading, lead, smallHeading } from "@/components/ui/styles";

import { ClipWithPause } from "@/components/work/clip-with-pause";

import { conceptLabel, sites } from "@/content/work";
import { getSites } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type SitePageProps = PageProps<"/work/[slug]">;

// All five pages are made at build time, so there's nothing to show a placeholder for.
export const instant = false;

export const generateStaticParams = () => sites.map(({ slug }) => ({ slug }));

const findSite = async (params: SitePageProps["params"]) => {
  const { slug } = await params;
  const allSites = await getSites();

  return allSites.find((site) => site.slug === slug);
};

export const generateMetadata = async ({ params }: SitePageProps) => {
  const site = await findSite(params);
  if (!site) return {};

  return pageMetadata({
    path: `/work/${site.slug}`,
    title: `${site.name}: ${site.line.toLowerCase()}`,
    description: `How we designed and built ${site.name}, a concept site for a made-up ${site.what.toLowerCase()} brand.`,
  });
};

const SitePage = async ({ params }: SitePageProps) => {
  const site = await findSite(params);
  if (!site) notFound();

  const allSites = await getSites();
  const index = allSites.findIndex(({ slug }) => slug === site.slug);
  const next = allSites[(index + 1) % allSites.length];

  return (
    <article>
      <header
        style={{
          backgroundColor: site.colours.back,
          color: site.colours.text,
        }}
      >
        <div
          className={cn(container, "pt-12 pb-16 sm:pt-20 lg:pt-24 lg:pb-24")}
        >
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div>
              <p className="text-lg font-semibold">{conceptLabel}</p>
              <h1 className="mt-3 font-display text-7xl leading-[0.9] tracking-[-0.02em] sm:text-9xl lg:text-[11rem]">
                {site.name}
              </h1>
            </div>
            <div className="lg:pb-4">
              <p className={cn(lead, "max-w-[26ch]")}>{site.line}</p>
              {site.url && (
                <div className="mt-5">
                  <Button
                    href={site.url}
                    variant="secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open the site
                  </Button>
                </div>
              )}
            </div>
          </div>
          <div className="mt-12 lg:mt-16">
            <ClipWithPause slug={site.slug} name={site.name} />
          </div>
        </div>
      </header>

      <section
        className={cn(
          container,
          "grid gap-8 py-20 sm:py-28 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:py-36",
        )}
      >
        <h2 className={heading}>The idea</h2>
        <p className="max-w-[44ch] text-xl leading-relaxed sm:text-[1.75rem] sm:leading-[1.5]">
          {site.idea}
        </p>
      </section>

      <div className="grid gap-1 sm:grid-cols-2">
        {[1, 2].map((shot) => (
          <div key={shot} className="relative aspect-[1.6]">
            <Image
              src={`/work/${site.slug}/desk-${shot}.webp`}
              alt={`Another part of the ${site.name} site`}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <section
        className={cn(
          container,
          "grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:py-36",
        )}
      >
        <h2 className={heading}>What was hard</h2>
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {site.hard.map(({ title, body }) => (
            <div key={title} className="border-t border-line pt-5">
              <dt className={smallHeading}>{title}</dt>
              <dd className="mt-2.5 text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
                {body}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-canvas-deep">
        <div
          className={cn(
            container,
            "grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.7fr] lg:items-center lg:gap-16 lg:py-36",
          )}
        >
          <div>
            <h2 className={heading}>On a phone</h2>
            <p className={cn(lead, "mt-4 max-w-[34ch] text-ink-soft")}>
              {site.phone}
            </p>
            <h3 className="mt-10 text-lg font-semibold">Made with</h3>
            <ul className="mt-1.5 text-lg text-ink-soft">
              {site.madeWith.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-7">
            {[1, 2, 3].map((shot) => (
              <div
                key={shot}
                className="relative aspect-[0.4621] overflow-hidden rounded-[1rem] ring-4 ring-night sm:rounded-[1.75rem] sm:ring-8"
              >
                <Image
                  src={`/work/${site.slug}/phone-${shot}.webp`}
                  alt={`The ${site.name} site on a phone`}
                  fill
                  sizes="(min-width: 1024px) 20vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Link
        href={`/work/${next.slug}`}
        style={{
          backgroundColor: next.colours.back,
          color: next.colours.text,
        }}
        className="group block"
      >
        <span className={cn(container, "block py-16 sm:py-24")}>
          <span className="block text-lg font-semibold">Next door</span>
          <span className="mt-2 block font-display text-6xl leading-none underline decoration-transparent decoration-4 underline-offset-8 transition-colors group-hover:decoration-current sm:text-8xl">
            {next.name}
          </span>
        </span>
      </Link>
    </article>
  );
};

export default SitePage;
