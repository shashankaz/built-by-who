import Link from "next/link";

import { cn } from "cn";

import { container } from "@/components/ui/styles";

import type { NavLink } from "@/site";

type SiteFooterProps = { navLinks: NavLink[] };

export const SiteFooter: React.FC<SiteFooterProps> = ({ navLinks }) => {
  const footerLinks = [...navLinks, { href: "/contact", label: "Contact" }];

  return (
    <footer className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] mask-t-from-40% bg-size-[5rem_5rem] bg-position-[center_bottom] opacity-60 sm:bg-size-[7.5rem_7.5rem]"
      />

      <nav
        aria-label="Footer"
        className={cn(container, "pt-12 sm:pt-16 lg:pt-20")}
      >
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-base text-ink-soft sm:gap-x-8 sm:text-lg">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto mt-10 max-w-400 px-5 pb-8 sm:mt-14 sm:px-8 sm:pb-10 lg:mt-16 lg:pb-4">
        <div className="@container relative">
          <p className="-mx-[0.07em] bg-linear-to-b from-accent/50 to-accent/0 to-70% bg-clip-text pb-[0.2em] font-display text-[17.2cqw] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap text-transparent [-webkit-text-stroke:1px_--alpha(var(--color-accent)/35%)]">
            Build by Who
          </p>
          <p className="text-center text-base text-ink-soft sm:text-lg lg:absolute lg:inset-x-0 lg:bottom-[27%]">
            Who built this site? We did.
          </p>
        </div>
      </div>
    </footer>
  );
};
