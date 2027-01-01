"use server";

import { updateTag } from "next/cache";

import { prisma } from "@/lib/prisma";
import { projectsTag } from "@/lib/projects";
import { requireSession } from "@/lib/session";
import {
  projectIdSchema,
  projectSchema,
  type ProjectValues,
} from "@/schemas/project";

const emptyToNull = (value: string) => value || null;

const slugBase = (name: string) => {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");

  return base || "work";
};

const nextSlug = async (name: string) => {
  const base = slugBase(name);
  const rows = await prisma.project.findMany({ select: { slug: true } });
  const taken = new Set(rows.map(({ slug }) => slug));

  if (!taken.has(base)) return base;

  for (let n = 2; n < 1000; n += 1) {
    const suffix = `-${n}`;
    const stem = base.slice(0, 60 - suffix.length).replace(/-+$/g, "") || "work";
    const candidate = `${stem}${suffix}`;
    if (!taken.has(candidate)) return candidate;
  }

  return `work-${Date.now().toString(36)}`.slice(0, 60);
};

const nextSortOrder = async () => {
  const latest = await prisma.project.aggregate({ _max: { sortOrder: true } });
  return (latest._max.sortOrder ?? -1) + 1;
};

export const saveProject = async (values: ProjectValues, id?: string) => {
  await requireSession();

  const project = projectSchema.safeParse(values);
  const projectId = projectIdSchema.optional().safeParse(id);

  if (!project.success || !projectId.success) return { saved: false };

  const fields = {
    name: project.data.name,
    line: project.data.line,
    summary: project.data.line,
    image: project.data.image,
    video: emptyToNull(project.data.video),
    url: emptyToNull(project.data.url),
    published: project.data.published,
  };

  try {
    if (projectId.data) {
      await prisma.project.update({
        where: { id: projectId.data },
        data: fields,
      });
    } else {
      await prisma.project.create({
        data: {
          ...fields,
          slug: await nextSlug(project.data.name),
          kind: "SAMPLE",
          sortOrder: await nextSortOrder(),
          colourBack: "#1c1c1c",
          colourText: "#f4f0ea",
        },
      });
    }
  } catch (error) {
    console.error("Project not saved:", error);
    return { saved: false };
  }

  updateTag(projectsTag);

  return { saved: true };
};

export const deleteProject = async (id: string) => {
  await requireSession();

  const projectId = projectIdSchema.safeParse(id);
  if (!projectId.success) return { deleted: false };

  try {
    await prisma.project.deleteMany({ where: { id: projectId.data } });
  } catch (error) {
    console.error("Project not deleted:", error);
    return { deleted: false };
  }

  updateTag(projectsTag);

  return { deleted: true };
};
