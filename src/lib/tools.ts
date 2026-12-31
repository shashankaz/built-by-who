import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/lib/prisma";
import { showReminders } from "@/site";

export const toolsTag = "tools";

const findTools = () =>
  prisma.tool.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      summary: true,
      kind: true,
      image: true,
      url: true,
    },
  });

const getSavedTools = async () => {
  "use cache";
  cacheLife("default");
  cacheTag(toolsTag);

  return findTools().catch(findTools);
};

export type Tool = Awaited<ReturnType<typeof getSavedTools>>[number];

export const getTools = async () => {
  const tools = await getSavedTools();

  return { tools, showTools: tools.length > 0 || showReminders };
};
