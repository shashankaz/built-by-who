import { z } from "zod";

import { copyKeys } from "@/content/pages";

export const copySchema = z.object(
  Object.fromEntries(
    copyKeys.map((key) => [
      key,
      z
        .string()
        .trim()
        .min(1, "This line can't be empty.")
        .max(500, "Keep this line to 500 characters or fewer."),
    ]),
  ) as Record<(typeof copyKeys)[number], z.ZodString>,
);

export type CopyValues = z.infer<typeof copySchema>;
