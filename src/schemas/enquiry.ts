import { z } from "zod";

import { enquiryQuestions } from "@/content";
import { isEmail, isPhone } from "@/lib/contact";

export const enquirySchema = z
  .object({
    kind: z.enum(["website", "product", "unsure"]),
    type: z.string(),
    stage: z.string(),
    timing: z.string(),
    contact: z
      .string()
      .trim()
      .max(200, { abort: true })
      .refine((contact) => isEmail(contact) || isPhone(contact)),
  })
  .refine((enquiry) =>
    enquiryQuestions[enquiry.kind].every(({ id, options }) =>
      options.includes(enquiry[id]),
    ),
  );

export type EnquiryValues = z.infer<typeof enquirySchema>;
