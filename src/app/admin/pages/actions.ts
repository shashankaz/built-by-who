"use server";

import { updateTag } from "next/cache";

import { copyKeys } from "@/content/pages";
import { contentTag } from "@/lib/content";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";
import { copySchema, type CopyValues } from "@/schemas/copy";

export const saveCopy = async (values: CopyValues) => {
  await requireSession();

  const copy = copySchema.safeParse(values);
  if (!copy.success) return { saved: false };

  try {
    await prisma.$transaction(
      copyKeys.map((key) =>
        prisma.pageCopy.upsert({
          where: { key },
          update: { value: copy.data[key] },
          create: { key, value: copy.data[key] },
        }),
      ),
    );
  } catch (error) {
    console.error("Page text not saved:", error);
    return { saved: false };
  }

  updateTag(contentTag);

  return { saved: true };
};
