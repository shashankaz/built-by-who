import Image from "next/image";

import { smallHeading } from "@/components/ui/styles";

import type { WorkItem } from "@/lib/projects";

type ProjectGridProps = {
  projects: WorkItem[];
  label?: string;
};

export const ProjectGrid: React.FC<ProjectGridProps> = ({
  projects,
  label,
}) => {
  return (
    <ul className="grid gap-x-8 gap-y-10 sm:gap-y-14 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.id} className="wrap-anywhere">
          <div
            className={
              project.imageTwo ? "grid gap-3 sm:grid-cols-2" : undefined
            }
          >
            <div className="relative aspect-16/10 overflow-hidden rounded-[3px] bg-canvas-deep">
              <Image
                src={project.image}
                alt={`Screenshot of ${project.name}`}
                fill
                unoptimized
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            {project.imageTwo && (
              <div className="relative aspect-16/10 overflow-hidden rounded-[3px] bg-canvas-deep">
                <Image
                  src={project.imageTwo}
                  alt={`Another screenshot of ${project.name}`}
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            )}
          </div>
          {label && <p className="mt-5 font-semibold">{label}</p>}
          <h3 className={`${smallHeading} ${label ? "mt-2" : "mt-5"}`}>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
              >
                {project.name}
              </a>
            ) : (
              project.name
            )}
          </h3>
          <p className="mt-1.5 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-soft sm:mt-2">
            {project.summary}
          </p>
        </li>
      ))}
    </ul>
  );
};
