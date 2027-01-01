import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/lib/prisma";

export const projectsTag = "projects";

const findProjects = () =>
  prisma.project.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    select: {
      id: true,
      name: true,
      summary: true,
      image: true,
      imageTwo: true,
      url: true,
      kind: true,
    },
  });

const getProjects = async () => {
  "use cache";
  cacheLife("default");
  cacheTag(projectsTag);

  return findProjects().catch(findProjects);
};

export type Project = Awaited<ReturnType<typeof getProjects>>[number];

// Our own five sites don't need the database, so the page still works when it can't be reached.
export const getPublishedWork = () =>
  getProjects().catch((error) => {
    console.error("Projects not loaded:", error);
    return [];
  });

export const getClientWork = async () =>
  (await getPublishedWork()).filter((project) => project.kind === "CLIENT");

export const getSampleWork = async () =>
  (await getPublishedWork()).filter((project) => project.kind === "SAMPLE");
