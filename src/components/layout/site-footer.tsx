import Link from "next/link";

import { cn } from "cn";

import { container } from "@/components/ui/styles";

import type { NavLink } from "@/site";

type SiteFooterProps = { navLinks: NavLink[] };

export const SiteFooter: React.FC<SiteFooterProps> = ({ navLinks }) => {
  return (
    <footer className="overflow-hidden">
      <div
        className={cn(
          container,
          "pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-14",
        )}
      >
        <div className="flex flex-col gap-5 text-base text-ink-soft sm:gap-6 sm:text-lg lg:flex-row lg:items-baseline lg:justify-between">
          <p>Who built this site? We did.</p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-8">
              {[...navLinks, { href: "/contact", label: "Contact" }].map(
                (link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>
        <div className="@container mt-10 sm:mt-16 lg:mt-24">
          <p className="-mx-[0.07em] font-display text-[17.2cqw] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap">
            Build by Who
          </p>
        </div>
      </div>
    </footer>
  );
};
