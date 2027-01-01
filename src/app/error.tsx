"use client";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { container, lead, pageHeading } from "@/components/ui/styles";

type ErrorPageProps = { retry: () => void };

const ErrorPage: React.FC<ErrorPageProps> = ({ retry }) => {
  return (
    <main className={cn(container, "py-20 sm:py-28 lg:py-40")}>
      <h1 className={pageHeading}>Something went wrong</h1>
      <p className={cn(lead, "mt-6 mb-8 max-w-[46ch] text-ink-soft")}>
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
