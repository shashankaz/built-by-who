"use server";

import { updateTag } from "next/cache";

import { contentTag } from "@/lib/content";
import { prisma } from "@/lib/prisma";
import { projectsTag } from "@/lib/projects";
import { requireSession } from "@/lib/session";
import { conceptLinkSchema } from "@/schemas/contact";
import {
  projectIdSchema,
  projectSchema,
  type ProjectValues,
} from "@/schemas/project";

export const saveProject = async (values: ProjectValues, id?: string) => {
  await requireSession();

  const project = projectSchema.safeParse(values);
  const projectId = projectIdSchema.optional().safeParse(id);

  if (!project.success || !projectId.success) return { saved: false };

  const data = {
    ...project.data,
    imageTwo: project.data.imageTwo || null,
    url: project.data.url || null,
  };

  try {
    if (projectId.data) {
      await prisma.project.update({ where: { id: projectId.data }, data });
    } else {
      await prisma.project.create({ data });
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

export const saveConceptLink = async (slug: string, url: string) => {
  await requireSession();

  const link = conceptLinkSchema.safeParse({ slug, url });
  if (!link.success) return { saved: false };

  try {
    await prisma.conceptLink.upsert({
      where: { slug: link.data.slug },
      update: { url: link.data.url || null },
      create: { slug: link.data.slug, url: link.data.url || null },
    });
  } catch (error) {
    console.error("Concept link not saved:", error);
    return { saved: false };
  }

  updateTag(contentTag);

  return { saved: true };
};
