import { z } from "zod";

export const faqSchema = z.object({
  question: z
    .string()
    .trim()
    .min(1, "Add the question.")
    .max(200, "Keep the question to 200 characters or fewer."),
  answer: z
    .string()
    .trim()
    .min(1, "Add the answer.")
    .max(1000, "Keep the answer to 1,000 characters or fewer."),
  sortOrder: z.coerce
    .number()
    .int("Use a whole number.")
    .min(0, "Use 0 or more.")
    .max(999, "Use 999 or less."),
});

export const faqIdSchema = z.uuid();

export type FaqInput = z.input<typeof faqSchema>;
export type FaqValues = z.output<typeof faqSchema>;

export type SavedFaq = FaqValues & { id: string };
