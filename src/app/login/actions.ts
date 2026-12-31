"use server";

import { redirect } from "next/navigation";

import { isAdminLogin } from "@/lib/admin";
import { hasTooManyAttempts } from "@/lib/attempts";
import { endSession, startSession } from "@/lib/session";
import { loginSchema, type LoginValues } from "@/schemas/auth";

export const signIn = async (values: LoginValues) => {
  const login = loginSchema.safeParse(values);

  if (!login.success) {
    return { error: "Check your email and password." };
  }

  const isBlocked = await hasTooManyAttempts();

  if (isBlocked) {
    return { error: "Too many tries. Wait 15 minutes, then try again." };
  }

  const isAdmin = isAdminLogin(login.data);

  if (!isAdmin) {
    return { error: "That email and password aren't right." };
  }

  await startSession({ email: login.data.email });

  return { error: "" };
};

export const signOut = async () => {
  await endSession();
  redirect("/login");
};
