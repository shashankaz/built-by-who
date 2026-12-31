import type { Metadata } from "next";
import Link from "next/link";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { container } from "@/components/ui/styles";

import { signOut } from "@/app/login/actions";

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
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="underline decoration-edge decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
            >
              View site
            </Link>
            <form action={signOut}>
              <Button type="submit" variant="secondary" size="small">
                Sign out
              </Button>
            </form>
          </div>
        </div>
      </header>
      <main className={cn(container, "pt-10 pb-20 lg:pt-14 lg:pb-28")}>
        {children}
      </main>
    </>
  );
};

export default AdminLayout;
