"use server";

import { updateTag } from "next/cache";

import { contentTag, settingsId } from "@/lib/content";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";
import { settingsSchema, type SettingsValues } from "@/schemas/contact";
import {
  personIdSchema,
  personSchema,
  type PersonValues,
} from "@/schemas/person";

export const saveSettings = async (values: SettingsValues) => {
  await requireSession();

  const settings = settingsSchema.safeParse(values);
  if (!settings.success) return { saved: false };

  try {
    await prisma.siteSettings.upsert({
      where: { id: settingsId },
      update: settings.data,
      create: { id: settingsId, ...settings.data },
    });
  } catch (error) {
    console.error("Contact details not saved:", error);
    return { saved: false };
  }

  updateTag(contentTag);

  return { saved: true };
};

export const savePerson = async (values: PersonValues, id?: string) => {
  await requireSession();

  const person = personSchema.safeParse(values);
  const personId = personIdSchema.optional().safeParse(id);

  if (!person.success || !personId.success) return { saved: false };

  try {
    if (personId.data) {
      await prisma.person.update({
        where: { id: personId.data },
        data: person.data,
      });
    } else {
      await prisma.person.create({ data: person.data });
    }
  } catch (error) {
    console.error("Person not saved:", error);
    return { saved: false };
  }

  updateTag(contentTag);

  return { saved: true };
};

export const deletePerson = async (id: string) => {
  await requireSession();

  const personId = personIdSchema.safeParse(id);
  if (!personId.success) return { deleted: false };

  try {
    await prisma.person.deleteMany({ where: { id: personId.data } });
  } catch (error) {
    console.error("Person not deleted:", error);
    return { deleted: false };
  }

  updateTag(contentTag);

  return { deleted: true };
};
