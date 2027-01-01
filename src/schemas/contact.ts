import { z } from "zod";

export const settingsSchema = z.object({
  email: z.union([
    z.literal(""),
    z.email("Check the email address.").max(200, "That email is too long."),
  ]),
  whatsapp: z
    .string()
    .trim()
    .max(40, "That number is too long.")
    .regex(
      /^$|^\+?[\d\s().-]+$/,
      "Use a number with the country code, like +91 98765 43210.",
    ),
});

export const conceptLinkSchema = z.object({
  slug: z.enum(["glugg", "manzil", "nishabd", "nurai", "peethpeeche"]),
  url: z
    .string()
    .trim()
    .max(2000, "That address is too long.")
    .regex(
      /^$|^https?:\/\/[^\s/\\]/i,
      "Use a full address, starting with https://.",
    ),
});

export type SettingsValues = z.infer<typeof settingsSchema>;
export type ConceptLinkValues = z.infer<typeof conceptLinkSchema>;
