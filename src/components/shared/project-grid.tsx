import Image from "next/image";

import { Reminder } from "@/components/ui/reminder";

import type { Project } from "@/content";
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
    <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.name}>
          <div className="relative aspect-16/10 overflow-hidden rounded-xl border border-line bg-canvas-deep">
            <Image
              src={project.image}
              alt={`Screenshot of ${project.name}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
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
          <p className="mt-2 max-w-[52ch] leading-relaxed text-ink-soft">
            {project.summary}
          </p>
        </li>
      ))}
    </ul>
  );
};
