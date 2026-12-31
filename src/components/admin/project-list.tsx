import { ProjectItem } from "@/components/admin/project-item";

import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

export const ProjectList = async () => {
  await requireSession();
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, summary: true, image: true, url: true },
  });

  if (projects.length === 0) {
    return (
      <p className="py-8 text-lg text-ink-soft">
        Nothing here yet. Add your first project with the form.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line">
      {projects.map((project) => (
        <ProjectItem
          key={project.id}
          project={{ ...project, url: project.url ?? "" }}
        />
      ))}
    </ul>
  );
};
