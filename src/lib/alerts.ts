import "server-only";

import { enquiryKinds, enquiryQuestions } from "@/content";
import { siteUrl } from "@/lib/seo";
import type { EnquiryValues } from "@/schemas/enquiry";

const oneLine = (text: string) => text.replace(/\s+/g, " ");

const getMessage = ({ kind, company, contact, ...answers }: EnquiryValues) => {
  const wanted = enquiryKinds.find(({ value }) => value === kind)?.label;

  const facts = [
    `Reply to: ${contact}`,
    ...(company ? [`Business: ${company}`] : []),
    `Needs: ${wanted}`,
    ...enquiryQuestions[kind].map(({ id, title }) => `${title} ${answers[id]}`),
    ...(siteUrl ? ["", `Open it in the admin: ${siteUrl}/admin/leads`] : []),
  ];

  return {
    subject: oneLine(`New enquiry: ${wanted}${company && `, ${company}`}`),
    text: facts.join("\n"),
  };
};

/**
 * Emails us about a new enquiry. It never throws: the enquiry is already saved,
 * so a missing email must not look like an error to the visitor.
 */
export const sendAlert = async (enquiry: EnquiryValues) => {
  const { RESEND_API_KEY, ALERT_EMAIL_FROM, ALERT_EMAIL_TO } = process.env;

  if (!RESEND_API_KEY || !ALERT_EMAIL_FROM || !ALERT_EMAIL_TO) {
    console.warn(
      "Enquiry saved, but no alert sent: email settings are missing.",
    );
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: ALERT_EMAIL_FROM,
        to: ALERT_EMAIL_TO,
        ...getMessage(enquiry),
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      throw new Error(`The email service answered ${response.status}.`);
    }
  } catch (error) {
    console.error("Enquiry saved, but the alert failed:", error);
  }
};
