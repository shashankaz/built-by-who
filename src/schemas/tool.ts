import { z } from "zod";

import { projectSchema } from "@/schemas/project";

export const toolKinds = [
  { value: "SITE", label: "Site to visit" },
  { value: "DOWNLOAD", label: "File to download" },
];

export const toolSchema = z.object({
  kind: z.enum(["SITE", "DOWNLOAD"]),
  name: z
    .string()
    .trim()
    .min(1, "Add the tool's name.")
    .max(100, "Keep the name to 100 characters or fewer."),
  summary: projectSchema.shape.summary,
  image: projectSchema.shape.image,
  url: z
    .string()
    .trim()
    .max(2000, "That address is too long.")
    .regex(
      /^(\/|https:\/\/)[^\s/\\]/i,
      "Use an https:// address or a path like /tools/md-reader.zip.",
    ),
});

export const toolIdSchema = z.uuid();

export type ToolValues = z.infer<typeof toolSchema>;

export type SavedTool = ToolValues & { id: string };
