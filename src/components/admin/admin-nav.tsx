"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "cn";

const links = [
  { href: "/admin", label: "Admin" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/work", label: "Work" },
  { href: "/admin/tools", label: "Tools" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/pages", label: "Pages" },
  { href: "/admin/questions", label: "Questions" },
  { href: "/admin/contact", label: "Contact" },
];

export const AdminNav = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin" className="border-b border-line">
      <ul className="mx-auto flex w-full max-w-[82rem] flex-wrap gap-x-5 gap-y-2 px-5 py-3 sm:px-8 lg:px-12">
        {links.map(({ href, label }) => {
          const current =
            href === "/admin" ? pathname === href : pathname.startsWith(href);

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "text-[0.9375rem] font-semibold underline decoration-2 underline-offset-4",
                  current
                    ? "decoration-ink"
                    : "decoration-transparent hover:decoration-ink",
                )}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
