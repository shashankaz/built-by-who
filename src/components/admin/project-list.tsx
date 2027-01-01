import { ProjectItem } from "@/components/admin/project-item";

import type { ProjectKind } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

type ProjectListProps = { kind: ProjectKind };

export const ProjectList: React.FC<ProjectListProps> = async ({ kind }) => {
  await requireSession();
  const projects = await prisma.project.findMany({
    where: { kind },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    select: {
      id: true,
      name: true,
      summary: true,
      image: true,
      imageTwo: true,
      url: true,
      kind: true,
      published: true,
      sortOrder: true,
    },
  });

  if (projects.length === 0) {
    return (
      <p className="py-8 text-lg text-ink-soft">
        Nothing here yet. Add the first one with the form.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line">
      {projects.map((project) => (
        <ProjectItem
          key={project.id}
          project={{
            ...project,
            imageTwo: project.imageTwo ?? "",
            url: project.url ?? "",
          }}
        />
      ))}
    </ul>
  );
};
