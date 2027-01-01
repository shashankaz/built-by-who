import { z } from "zod";

export const personSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Add the person's name.")
    .max(80, "Keep the name to 80 characters or fewer."),
  role: z
    .string()
    .trim()
    .min(1, "Add what they do.")
    .max(80, "Keep the role to 80 characters or fewer."),
  line: z
    .string()
    .trim()
    .min(1, "Add one true line about them.")
    .max(200, "Keep the line to 200 characters or fewer."),
  sortOrder: z.coerce
    .number()
    .int("Use a whole number.")
    .min(0, "Use 0 or more.")
    .max(999, "Use 999 or less."),
});

export const personIdSchema = z.uuid();

export type PersonInput = z.input<typeof personSchema>;
export type PersonValues = z.output<typeof personSchema>;

export type SavedPerson = PersonValues & { id: string };
