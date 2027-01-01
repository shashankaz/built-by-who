import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { container, heading, lead, smallHeading } from "@/components/ui/styles";

import { ClipWithPause } from "@/components/work/clip-with-pause";

import { conceptLabel, defaultWork } from "@/content/work";
import { getPublishedWork, getWorkBySlug } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

type SitePageProps = PageProps<"/work/[slug]">;

// Case studies are made ahead of time, so there's nothing to show a placeholder for.
export const instant = false;

export const generateStaticParams = () =>
  defaultWork.map(({ slug }) => ({ slug }));

const findWork = async (params: SitePageProps["params"]) => {
  const { slug } = await params;
  return getWorkBySlug(slug);
};

export const generateMetadata = async ({ params }: SitePageProps) => {
  const item = await findWork(params);
  if (!item) return {};

  const about = item.what
    ? `a concept site for a made-up ${item.what.toLowerCase()} brand.`
    : "a concept site we designed and built.";

  return pageMetadata({
    path: `/work/${item.slug}`,
    title: `${item.name}: ${item.line.toLowerCase()}`,
    description: `How we designed and built ${item.name}, ${about}`,
  });
};

const SitePage = async ({ params }: SitePageProps) => {
  const item = await findWork(params);
  if (!item) notFound();

  const work = await getPublishedWork();
  const index = work.findIndex(({ slug }) => slug === item.slug);
  const next = work[(index + 1) % work.length];
  const label = item.kind === "SAMPLE" ? conceptLabel : "Client work";

  return (
    <article>
      <header
        style={{
          backgroundColor: item.colours.back,
          color: item.colours.text,
        }}
      >
        <div
          className={cn(container, "pt-12 pb-16 sm:pt-20 lg:pt-24 lg:pb-24")}
        >
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div>
              <p className="text-lg font-semibold">{label}</p>
              <h1 className="mt-3 font-display text-7xl leading-[0.9] tracking-[-0.02em] sm:text-9xl lg:text-[11rem]">
                {item.name}
              </h1>
            </div>
            <div className="lg:pb-4">
              <p className={cn(lead, "max-w-[26ch]")}>{item.line}</p>
              {item.url && (
                <div className="mt-5">
                  <Button
                    href={item.url}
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
            {item.video ? (
              <ClipWithPause
                name={item.name}
                src={item.video}
                poster={item.image}
              />
            ) : (
              <div className="relative aspect-[1.6] overflow-hidden rounded-[3px] shadow-lift">
                <Image
                  src={item.image}
                  alt={`The first screen of the ${item.name} site`}
                  fill
                  unoptimized={item.image.startsWith("https://")}
                  sizes="(min-width: 1024px) 80vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </header>

      {item.idea && (
        <section
          className={cn(
            container,
            "grid gap-8 py-20 sm:py-28 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:py-36",
          )}
        >
          <h2 className={heading}>The idea</h2>
          <p className="max-w-[44ch] text-xl leading-relaxed sm:text-[1.75rem] sm:leading-[1.5]">
            {item.idea}
          </p>
        </section>
      )}

      {item.desk.length > 0 && (
        <div
          className={
            item.desk.length > 1 ? "grid gap-1 sm:grid-cols-2" : undefined
          }
        >
          {item.desk.map((src) => (
            <div key={src} className="relative aspect-[1.6]">
              <Image
                src={src}
                alt={`Another part of the ${item.name} site`}
                fill
                unoptimized={src.startsWith("https://")}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {item.hard.length > 0 && (
        <section
          className={cn(
            container,
            "grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:py-36",
          )}
        >
          <h2 className={heading}>What was hard</h2>
          <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {item.hard.map(({ title, body }) => (
              <div key={title} className="border-t border-line pt-5">
                <dt className={smallHeading}>{title}</dt>
                <dd className="mt-2.5 text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
                  {body}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {(item.phone || item.madeWith.length > 0 || item.phones.length > 0) && (
        <section className="bg-canvas-deep">
          <div
            className={cn(
              container,
              "grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.7fr] lg:items-center lg:gap-16 lg:py-36",
            )}
          >
            <div>
              {(item.phone || item.phones.length > 0) && (
                <>
                  <h2 className={heading}>On a phone</h2>
                  {item.phone && (
                    <p className={cn(lead, "mt-4 max-w-[34ch] text-ink-soft")}>
                      {item.phone}
                    </p>
                  )}
                </>
              )}
              {item.madeWith.length > 0 && (
                <>
                  <h3 className="mt-10 text-lg font-semibold">Made with</h3>
                  <ul className="mt-1.5 text-lg text-ink-soft">
                    {item.madeWith.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            {item.phones.length > 0 && (
              <div className="grid grid-cols-3 gap-3 sm:gap-7">
                {item.phones.map((src) => (
                  <div
                    key={src}
                    className="relative aspect-[0.4621] overflow-hidden rounded-[1rem] ring-4 ring-night sm:rounded-[1.75rem] sm:ring-8"
                  >
                    <Image
                      src={src}
                      alt={`The ${item.name} site on a phone`}
                      fill
                      unoptimized={src.startsWith("https://")}
                      sizes="(min-width: 1024px) 20vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {next && (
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
      )}
    </article>
  );
};

export default SitePage;
