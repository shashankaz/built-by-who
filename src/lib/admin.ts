import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";

import type { LoginValues } from "@/schemas/auth";

const getDigest = (value: string) =>
  createHash("sha256").update(value).digest();

const isSame = (value: string, expected: string) =>
  timingSafeEqual(getDigest(value), getDigest(expected));

export const isAdminLogin = ({ email, password }: LoginValues) => {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are not set.");
  }

  const isEmailCorrect = isSame(email, ADMIN_EMAIL.toLowerCase());
  const isPasswordCorrect = isSame(password, ADMIN_PASSWORD);

  return isEmailCorrect && isPasswordCorrect;
};
