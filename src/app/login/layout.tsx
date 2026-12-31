import type { Metadata } from "next";
import Link from "next/link";

import { cn } from "cn";

import { container } from "@/components/ui/styles";

import { siteName } from "@/lib/seo";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type LoginLayoutProps = { children: React.ReactNode };

const LoginLayout: React.FC<LoginLayoutProps> = ({ children }) => {
  return (
    <>
      <header className="border-b border-line">
        <div className={cn(container, "flex h-16 items-center")}>
          <Link
            href="/"
            className="font-display text-xl font-semibold tracking-tight"
          >
            {siteName}
          </Link>
        </div>
      </header>
      <main className={cn(container, "pt-10 pb-20 sm:pt-16 lg:pt-20")}>
        <div className="mx-auto max-w-md">{children}</div>
      </main>
    </>
  );
};

export default LoginLayout;
