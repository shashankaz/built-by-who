"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { signIn } from "@/app/login/actions";
import { loginSchema, type LoginValues } from "@/schemas/auth";

export const LoginForm = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const [isSigningIn, startSigningIn] = useTransition();

  const handleSignIn = (values: LoginValues) =>
    startSigningIn(async () => {
      const { error } = await signIn(values).catch(() => ({
        error: "Something went wrong. Please try again.",
      }));

      if (error) {
        setError("root", { message: error });
      } else {
        startSigningIn(() => router.replace("/admin/leads"));
      }
    });

  return (
    <form
      noValidate
      method="post"
      onSubmit={handleSubmit(handleSignIn)}
      className="grid gap-5"
    >
      <div>
        <label htmlFor="email" className="font-medium">
          Email
        </label>
        <input
          {...register("email")}
          id="email"
          type="email"
          required
          autoComplete="username"
          aria-invalid={Boolean(errors.email)}
          aria-describedby="email-error"
          className={cn(fieldClass, "h-12")}
        />
        <p id="email-error" className="mt-1.5 text-alert empty:hidden">
          {errors.email?.message}
        </p>
      </div>

      <div>
        <label htmlFor="password" className="font-medium">
          Password
        </label>
        <input
          {...register("password")}
          id="password"
          type="password"
          required
          autoComplete="current-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby="password-error"
          className={cn(fieldClass, "h-12")}
        />
        <p id="password-error" className="mt-1.5 text-alert empty:hidden">
          {errors.password?.message}
        </p>
      </div>

      <p role="alert" className="text-alert empty:hidden">
        {errors.root?.message}
      </p>

      <div>
        <Button type="submit" disabled={isSigningIn}>
          {isSigningIn ? "Signing in..." : "Sign in"}
        </Button>
      </div>
    </form>
  );
};
