"use server";

import { updateTag } from "next/cache";

import { contentTag } from "@/lib/content";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";
import { faqIdSchema, faqSchema, type FaqValues } from "@/schemas/faq";

export const saveFaq = async (values: FaqValues, id?: string) => {
  await requireSession();

  const faq = faqSchema.safeParse(values);
  const faqId = faqIdSchema.optional().safeParse(id);

  if (!faq.success || !faqId.success) return { saved: false };

  try {
    if (faqId.data) {
      await prisma.faq.update({ where: { id: faqId.data }, data: faq.data });
    } else {
      await prisma.faq.create({ data: faq.data });
    }
  } catch (error) {
    console.error("Question not saved:", error);
    return { saved: false };
  }

  updateTag(contentTag);

  return { saved: true };
};

export const deleteFaq = async (id: string) => {
  await requireSession();

  const faqId = faqIdSchema.safeParse(id);
  if (!faqId.success) return { deleted: false };

  try {
    await prisma.faq.deleteMany({ where: { id: faqId.data } });
  } catch (error) {
    console.error("Question not deleted:", error);
    return { deleted: false };
  }

  updateTag(contentTag);

  return { deleted: true };
};
