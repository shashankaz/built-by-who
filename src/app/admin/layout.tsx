import type { Metadata } from "next";
import Link from "next/link";

import { cn } from "cn";

import { container } from "@/components/ui/styles";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type AdminLayoutProps = { children: React.ReactNode };

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <>
      <header className="border-b border-line">
        <div
          className={cn(
            container,
            "flex h-16 items-center justify-between gap-4",
          )}
        >
          <Link
            href="/admin"
            className="font-display text-xl font-semibold tracking-tight"
          >
            Admin
          </Link>
          <Link
            href="/"
            className="underline decoration-edge decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
          >
            View site
          </Link>
        </div>
      </header>
      <main className={cn(container, "pt-10 pb-20 lg:pt-14 lg:pb-28")}>
        {children}
      </main>
    </>
  );
};

export default AdminLayout;
