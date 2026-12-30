import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/lib/prisma";
import { showReminders } from "@/site";

export const projectsTag = "projects";

const findProjects = () =>
  prisma.project.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, summary: true, image: true, url: true },
  });

const getProjects = async () => {
  "use cache";
  cacheLife("default");
  cacheTag(projectsTag);

  return findProjects().catch(findProjects);
};

export type Project = Awaited<ReturnType<typeof getProjects>>[number];

export const getWork = async () => {
  const projects = await getProjects();

  return { projects, showWork: projects.length > 0 || showReminders };
};
