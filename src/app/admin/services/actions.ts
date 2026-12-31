"use server";

import { updateTag } from "next/cache";

import { prisma } from "@/lib/prisma";
import { servicesTag } from "@/lib/services";
import { requireSession } from "@/lib/session";
import {
  serviceIdSchema,
  serviceSchema,
  type ServiceValues,
} from "@/schemas/service";

export const saveService = async (values: ServiceValues, id?: string) => {
  await requireSession();

  const service = serviceSchema.safeParse(values);
  const serviceId = serviceIdSchema.optional().safeParse(id);

  if (!service.success || !serviceId.success) {
    return { saved: false };
  }

  const { data } = service;

  try {
    if (serviceId.data) {
      await prisma.service.update({ where: { id: serviceId.data }, data });
    } else {
      await prisma.service.create({ data });
    }
  } catch (error) {
    console.error("Service not saved:", error);
    return { saved: false };
  }

  updateTag(servicesTag);

  return { saved: true };
};

export const deleteService = async (id: string) => {
  await requireSession();

  const serviceId = serviceIdSchema.safeParse(id);

  if (!serviceId.success) {
    return { deleted: false };
  }

  try {
    await prisma.service.deleteMany({ where: { id: serviceId.data } });
  } catch (error) {
    console.error("Service not deleted:", error);
    return { deleted: false };
  }

  updateTag(servicesTag);

  return { deleted: true };
};
