import Image from "next/image";

import { Reminder } from "@/components/ui/reminder";

import type { Project } from "@/lib/projects";
import { showReminders } from "@/site";

type ProjectGridProps = { projects: Project[] };

export const ProjectGrid: React.FC<ProjectGridProps> = ({ projects }) => {
  if (projects.length === 0) {
    return showReminders ? (
      <div className="grid gap-8 md:grid-cols-2">
        <Reminder className="aspect-16/10">Add a past project</Reminder>
        <Reminder className="aspect-16/10">Add a past project</Reminder>
      </div>
    ) : null;
  }

  return (
    <ul className="grid gap-x-8 gap-y-10 sm:gap-y-14 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.id} className="wrap-anywhere">
          <div className="relative aspect-16/10 overflow-hidden rounded-xl border border-line bg-canvas-deep">
            <Image
              src={project.image}
              alt={`Screenshot of ${project.name}`}
              fill
              unoptimized
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold tracking-tight sm:mt-5 sm:text-xl">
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
          <p className="mt-1.5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-soft sm:mt-2 sm:text-base">
            {project.summary}
          </p>
        </li>
      ))}
    </ul>
  );
};
