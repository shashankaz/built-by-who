import Image from "next/image";
import Link from "next/link";

import { cn } from "cn";

import { ProjectGrid } from "@/components/shared/project-grid";
import { PageIntro } from "@/components/ui/page-intro";
import { container, heading, lead } from "@/components/ui/styles";

import { sampleLabel } from "@/content/pages";
import { conceptLabel } from "@/content/work";
import { getCopy, getSites } from "@/lib/content";
import { getClientWork, getSampleWork } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/work",
  title: "Our work",
  description:
    "Five websites we designed and built from an empty page: a soda, a burger place, a mountain hotel, a café and a T-shirt brand.",
});

const WorkPage = async () => {
  const [copy, sites, samples, projects] = await Promise.all([
    getCopy(),
    getSites(),
    getSampleWork(),
    getClientWork(),
  ]);

  return (
    <>
      <PageIntro title={copy["work.title"]}>{copy["work.body"]}</PageIntro>

      <ul>
        {sites.map((site, index) => (
          <li
            key={site.slug}
            style={{
              backgroundColor: site.colours.back,
              color: site.colours.text,
            }}
          >
            <Link
              href={`/work/${site.slug}`}
              className={cn(
                container,
                "group grid gap-9 py-14 sm:py-20 lg:grid-cols-[1fr_1.7fr] lg:items-center lg:gap-16 lg:py-28",
              )}
            >
              <div>
                <p className="font-semibold">{conceptLabel}</p>
                <h2 className="mt-3 font-display text-6xl leading-none sm:text-7xl">
                  {site.name}
                </h2>
                <p className={cn(lead, "mt-4 max-w-[28ch]")}>{site.line}</p>
                <p className="mt-7 w-fit text-lg font-semibold underline decoration-current/40 decoration-2 underline-offset-[6px] group-hover:decoration-current">
                  See how we built it
                </p>
              </div>
              <div className="relative aspect-[1.6] overflow-hidden rounded-[3px] shadow-lift">
                <Image
                  src={`/work/${site.slug}/poster.webp`}
                  alt={`The first screen of the ${site.name} site`}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  priority={index === 0}
                  className="object-cover transition-transform duration-700 ease-settle motion-safe:group-hover:scale-[1.02]"
                />
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {samples.length > 0 && (
        <section className={cn(container, "py-20 sm:py-28 lg:py-36")}>
          <h2 className={cn(heading, "mb-10 sm:mb-14")}>
            {copy["work.samples"]}
          </h2>
          <ProjectGrid projects={samples} label={sampleLabel} />
        </section>
      )}

      {projects.length > 0 && (
        <section className={cn(container, "py-20 sm:py-28 lg:py-36")}>
          <h2 className={cn(heading, "mb-10 sm:mb-14")}>
            {copy["work.clients"]}
          </h2>
          <ProjectGrid projects={projects} />
        </section>
      )}
    </>
  );
};

export default WorkPage;
