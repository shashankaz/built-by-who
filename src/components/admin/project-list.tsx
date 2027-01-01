import { ProjectItem } from "@/components/admin/project-item";

import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

const empty = (value: string | null) => value ?? "";

export const ProjectList = async () => {
  await requireSession();
  const projects = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    select: {
      id: true,
      name: true,
      slug: true,
      line: true,
      summary: true,
      image: true,
      video: true,
      url: true,
      published: true,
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
            id: project.id,
            name: project.name,
            slug: project.slug,
            line: project.line.trim() || project.summary,
            image: project.image,
            video: empty(project.video),
            url: empty(project.url),
            published: project.published,
          }}
        />
      ))}
    </ul>
  );
};
