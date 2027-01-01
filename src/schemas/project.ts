import { z } from "zod";

const address = z.string().trim().max(2000, "That address is too long.");

export const imageAddress = address.regex(
  /^(\/|https:\/\/)[^\s/\\]/i,
  "Use a path like /work/cafe.png or an https:// address.",
);

const optionalAddress = z.union([z.literal(""), imageAddress]);

export const summaryText = z
  .string()
  .trim()
  .min(1, "Add a short summary.")
  .max(300, "Keep the summary to 300 characters or fewer.");

export const projectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Add the project's name.")
    .max(100, "Keep the name to 100 characters or fewer."),
  line: z
    .string()
    .trim()
    .min(1, "Add the line shown under the name.")
    .max(160, "Keep the line to 160 characters or fewer."),
  image: imageAddress,
  video: optionalAddress,
  url: address.regex(
    /^$|^https?:\/\/[^\s/\\]/i,
    "Use a full address, starting with https://.",
  ),
  published: z.boolean(),
});

export const projectIdSchema = z.uuid();

export type ProjectInput = z.input<typeof projectSchema>;
export type ProjectValues = z.output<typeof projectSchema>;

export type SavedProject = ProjectValues & { id: string; slug: string };
