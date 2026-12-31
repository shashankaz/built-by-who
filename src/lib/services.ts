import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/lib/prisma";
import { showReminders } from "@/site";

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

export const getServices = async () => {
  const services = await getSavedServices();
  const showServices = services.length > 0 || showReminders;

  return { services, showServices };
};
