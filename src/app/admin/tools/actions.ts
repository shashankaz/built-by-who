"use server";

import { updateTag } from "next/cache";

import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";
import { toolsTag } from "@/lib/tools";
import { toolIdSchema, toolSchema, type ToolValues } from "@/schemas/tool";

export const saveTool = async (values: ToolValues, id?: string) => {
  await requireSession();

  const tool = toolSchema.safeParse(values);
  const toolId = toolIdSchema.optional().safeParse(id);

  if (!tool.success || !toolId.success) return { saved: false };

  const { data } = tool;

  try {
    if (toolId.data) {
      await prisma.tool.update({ where: { id: toolId.data }, data });
    } else {
      await prisma.tool.create({ data });
    }
  } catch (error) {
    console.error("Tool not saved:", error);
    return { saved: false };
  }

  updateTag(toolsTag);

  return { saved: true };
};

export const deleteTool = async (id: string) => {
  await requireSession();

  const toolId = toolIdSchema.safeParse(id);
  if (!toolId.success) return { deleted: false };

  try {
    await prisma.tool.deleteMany({ where: { id: toolId.data } });
  } catch (error) {
    console.error("Tool not deleted:", error);
    return { deleted: false };
  }

  updateTag(toolsTag);

  return { deleted: true };
};
