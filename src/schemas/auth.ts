import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .email("Check the email address.")
    .max(200, "That email address is too long.")
    .toLowerCase(),
  password: z
    .string()
    .min(1, "Enter your password.")
    .max(200, "That password is too long."),
});

export type LoginValues = z.infer<typeof loginSchema>;
