import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { container } from "@/components/ui/styles";

import { AdminNav } from "@/components/admin/admin-nav";
import { SignedInAs } from "@/components/admin/signed-in-as";

import { signOut } from "@/app/login/actions";
import { ensureContent } from "@/lib/content";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type AdminLayoutProps = { children: React.ReactNode };

const AdminShell: React.FC<AdminLayoutProps> = async ({ children }) => {
  await requireSession();
  await ensureContent();

  return (
    <>
      <header className="border-b border-line">
        <div
          className={cn(
            container,
            "flex h-16 items-center justify-between gap-4",
          )}
        >
          <p className="font-display text-xl">Admin</p>
          <div className="flex min-w-0 items-center gap-4 sm:gap-5">
            <p className="hidden max-w-56 truncate text-ink-soft sm:block">
              <Suspense fallback={null}>
                <SignedInAs />
              </Suspense>
            </p>
            <Link
              href="/"
              className="underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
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
      <AdminNav />
      <main className={cn(container, "pt-10 pb-20 lg:pt-14 lg:pb-28")}>
        {children}
      </main>
    </>
  );
};

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <Suspense
      fallback={<p className="px-5 py-10 text-lg text-ink-soft">Loading...</p>}
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
};

export default AdminLayout;
