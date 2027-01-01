import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/lib/prisma";

export const servicesTag = "services";

const findServices = () =>
  prisma.service.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, summary: true },
  });

const getSavedServices = async () => {
  "use cache";
  cacheLife("default");
  cacheTag(servicesTag);

  return findServices().catch(findServices);
};

// The five main services don't need the database, so the page still works when it can't be reached.
export const getServices = () =>
  getSavedServices().catch((error) => {
    console.error("Services not loaded:", error);
    return [];
  });
