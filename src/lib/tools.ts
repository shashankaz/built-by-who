import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/lib/prisma";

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

// Our own tools don't need the database, so the page still works when it can't be reached.
export const getTools = () =>
  getSavedTools().catch((error) => {
    console.error("Tools not loaded:", error);
    return [];
  });
