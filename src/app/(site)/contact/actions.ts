"use server";

import { after } from "next/server";

import { sendAlert } from "@/lib/alerts";
import { hasTooManyEnquiries } from "@/lib/attempts";
import { isEmail } from "@/lib/contact";
import { prisma } from "@/lib/prisma";
import { enquirySchema, type EnquiryValues } from "@/schemas/enquiry";

export type EnquiryResult = "sent" | "tooMany" | "failed";

export const sendEnquiry = async (
  values: EnquiryValues,
): Promise<EnquiryResult> => {
  const enquiry = enquirySchema.safeParse(values);
  if (!enquiry.success) return "failed";

  const { contact, website, company, ...answers } = enquiry.data;

  // Only a program fills in the hidden field. Say yes, and keep nothing.
  if (website) return "sent";
  if (await hasTooManyEnquiries()) return "tooMany";

  try {
    await prisma.lead.create({
      data: {
        ...answers,
        company: company || null,
        ...(isEmail(contact) ? { email: contact } : { phone: contact }),
      },
    });
  } catch (error) {
    console.error("Enquiry not saved:", error);
    return "failed";
  }

  after(() => sendAlert(enquiry.data));

  return "sent";
};
