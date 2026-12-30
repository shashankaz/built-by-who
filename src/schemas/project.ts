import { z } from "zod";

const address = z.string().trim().max(2000, "That address is too long.");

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
  image: address.regex(
    /^(\/|https:\/\/)[^\s/\\]/i,
    "Use a path like /work/cafe.png or an https:// address.",
  ),
  url: address.regex(
    /^$|^https?:\/\/[^\s/\\]/i,
    "Use a full address, starting with https://.",
  ),
});

export const projectIdSchema = z.uuid();

export type ProjectValues = z.infer<typeof projectSchema>;

export type SavedProject = ProjectValues & { id: string };
