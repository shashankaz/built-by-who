"use client";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { container, pageHeading } from "@/components/ui/styles";

type ErrorPageProps = { retry: () => void };

const ErrorPage: React.FC<ErrorPageProps> = ({ retry }) => {
  return (
    <main className={cn(container, "py-12 sm:py-20 lg:py-28")}>
      <h1 className={pageHeading}>Something went wrong</h1>
      <p className="mt-4 mb-6 max-w-[50ch] text-[1.0625rem] leading-relaxed text-ink-soft sm:mt-6 sm:mb-8 sm:text-xl">
        Please try again in a moment.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => retry()}>Try again</Button>
        <Button href="/" variant="secondary">
          Go to the home page
        </Button>
      </div>
    </main>
  );
};

export default ErrorPage;
