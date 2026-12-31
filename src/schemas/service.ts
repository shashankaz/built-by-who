import { z } from "zod";

import { projectSchema } from "@/schemas/project";

export const serviceSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Add the service's name.")
    .max(100, "Keep the name to 100 characters or fewer."),
  summary: projectSchema.shape.summary,
});

export const serviceIdSchema = z.uuid();

export type ServiceValues = z.infer<typeof serviceSchema>;

export type SavedService = ServiceValues & { id: string };
