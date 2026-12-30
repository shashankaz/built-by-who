"use server";

import { refresh } from "next/cache";

import { prisma } from "@/lib/prisma";
import {
  projectIdSchema,
  projectSchema,
  type ProjectValues,
} from "@/schemas/project";

export const saveProject = async (values: ProjectValues, id?: string) => {
  const project = projectSchema.safeParse(values);
  const projectId = projectIdSchema.optional().safeParse(id);

  if (!project.success || !projectId.success) return { saved: false };

  const data = { ...project.data, url: project.data.url || null };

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

  refresh();

  return { saved: true };
};

export const deleteProject = async (id: string) => {
  const projectId = projectIdSchema.safeParse(id);
  if (!projectId.success) return { deleted: false };

  try {
    await prisma.project.deleteMany({ where: { id: projectId.data } });
  } catch (error) {
    console.error("Project not deleted:", error);
    return { deleted: false };
  }

  refresh();

  return { deleted: true };
};
