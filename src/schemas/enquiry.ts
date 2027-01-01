import { z } from "zod";

import { enquiryKinds, enquiryQuestions, type EnquiryKind } from "@/content";
import { isEmail, isPhone } from "@/lib/contact";

const kinds = enquiryKinds.map(({ value }) => value) as [
  EnquiryKind,
  ...EnquiryKind[],
];

export const enquirySchema = z
  .object({
    kind: z.enum(kinds),
    type: z.string(),
    stage: z.string(),
    timing: z.string(),
    company: z.string().trim().max(100),
    contact: z
      .string()
      .trim()
      .max(200, { abort: true })
      .refine((contact) => isEmail(contact) || isPhone(contact)),
    // People can't see this field. Programs that fill in every field give themselves away.
    website: z.string().max(500),
  })
  .refine((enquiry) =>
    enquiryQuestions[enquiry.kind].every(({ id, options }) =>
      options.includes(enquiry[id]),
    ),
  );

export type EnquiryValues = z.infer<typeof enquirySchema>;
