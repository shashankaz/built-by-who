import { Suspense } from "react";
import type { Metadata } from "next";

import { heading } from "@/components/ui/styles";

import { LoginForm } from "@/components/login/login-form";
import { SignedInRedirect } from "@/components/login/signed-in-redirect";

export const metadata: Metadata = {
  title: "Admin sign in",
};

const LoginPage = () => {
  return (
    <>
      <Suspense>
        <SignedInRedirect />
      </Suspense>
      <h1 className={heading}>Admin sign in</h1>
      <div className="mt-8">
        <LoginForm />
      </div>
    </>
  );
};

export default LoginPage;
