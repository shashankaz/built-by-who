import Image from "next/image";
import Link from "next/link";

import { cn } from "cn";

import { PageIntro } from "@/components/ui/page-intro";
import { container, lead } from "@/components/ui/styles";

import { conceptLabel } from "@/content/work";
import { getCopy } from "@/lib/content";
import { getPublishedWork } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/work",
  title: "Our work",
  description:
    "Concept websites we designed and built from an empty page. Open any one to see how it was made, then open the live site.",
});

const WorkPage = async () => {
  const [copy, work] = await Promise.all([getCopy(), getPublishedWork()]);

  return (
    <>
      <PageIntro title={copy["work.title"]}>{copy["work.body"]}</PageIntro>

      <ul>
        {work.map((item, index) => (
          <li
            key={item.slug}
            style={{
              backgroundColor: item.colours.back,
              color: item.colours.text,
            }}
          >
            <Link
              href={`/work/${item.slug}`}
              className={cn(
                container,
                "group grid gap-9 py-14 sm:py-20 lg:grid-cols-[1fr_1.7fr] lg:items-center lg:gap-16 lg:py-28",
              )}
            >
              <div>
                <p className="font-semibold">
                  {item.kind === "SAMPLE" ? conceptLabel : copy["work.clients"]}
                </p>
                <h2 className="mt-3 font-display text-6xl leading-none sm:text-7xl">
                  {item.name}
                </h2>
                <p className={cn(lead, "mt-4 max-w-[28ch]")}>{item.line}</p>
                <p className="mt-7 w-fit text-lg font-semibold underline decoration-current/40 decoration-2 underline-offset-[6px] group-hover:decoration-current">
                  See how we built it
                </p>
              </div>
              <div className="relative aspect-[1.6] overflow-hidden rounded-[3px] shadow-lift">
                <Image
                  src={item.image}
                  alt={`The first screen of the ${item.name} site`}
                  fill
                  unoptimized={item.image.startsWith("https://")}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  priority={index === 0}
                  className="object-cover transition-transform duration-700 ease-settle motion-safe:group-hover:scale-[1.02]"
                />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default WorkPage;
