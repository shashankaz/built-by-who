import { z } from "zod";

const address = z.string().trim().max(2000, "That address is too long.");

const imageAddress = address.regex(
  /^(\/|https:\/\/)[^\s/\\]/i,
  "Use a path like /work/cafe.png or an https:// address.",
);

export const projectKinds = [
  { value: "SAMPLE", label: "Sample by us" },
  { value: "CLIENT", label: "Client work" },
] as const;

export const projectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Add the project's name.")
    .max(100, "Keep the name to 100 characters or fewer."),
  summary: z
    .string()
    .trim()
    .min(1, "Add a short summary.")
    .max(300, "Keep the summary to 300 characters or fewer."),
  image: imageAddress,
  imageTwo: z.union([z.literal(""), imageAddress]),
  url: address.regex(
    /^$|^https?:\/\/[^\s/\\]/i,
    "Use a full address, starting with https://.",
  ),
  kind: z.enum(["CLIENT", "SAMPLE"]),
  published: z.boolean(),
  sortOrder: z.coerce
    .number()
    .int("Use a whole number.")
    .min(0, "Use 0 or more.")
    .max(999, "Use 999 or less."),
});

export const projectIdSchema = z.uuid();

export type ProjectInput = z.input<typeof projectSchema>;
export type ProjectValues = z.output<typeof projectSchema>;

export type SavedProject = ProjectValues & { id: string };
