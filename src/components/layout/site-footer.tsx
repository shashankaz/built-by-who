import Link from "next/link";

import { cn } from "cn";

import { container } from "@/components/ui/styles";

import { navLinks } from "@/site";

export const SiteFooter = () => {
  return (
    <footer
      className={cn(
        container,
        "flex flex-col gap-6 py-10 md:flex-row md:items-baseline md:justify-between",
      )}
    >
      <p>
        <span className="font-display text-lg font-semibold tracking-tight">
          Built by Who
        </span>
        <span className="mt-1 block text-ink-soft">
          Who built this site? We did.
        </span>
      </p>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-7 gap-y-3">
          {[...navLinks, { href: "/contact", label: "Contact" }].map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
};
