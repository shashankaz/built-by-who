"use server";

import { isEmail } from "@/lib/contact";
import { prisma } from "@/lib/prisma";
import { enquirySchema, type EnquiryValues } from "@/schemas/enquiry";

export const sendEnquiry = async (values: EnquiryValues) => {
  const enquiry = enquirySchema.safeParse(values);
  if (!enquiry.success) return { sent: false };

  const { contact, ...answers } = enquiry.data;

  try {
    await prisma.lead.create({
      data: {
        ...answers,
        ...(isEmail(contact) ? { email: contact } : { phone: contact }),
      },
    });
  } catch (error) {
    console.error("Enquiry not saved:", error);
    return { sent: false };
  }

  return { sent: true };
};
