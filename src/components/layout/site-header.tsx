"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "cn";

import { StartLink } from "@/components/shared/start-link";

import { NavLinks } from "@/components/layout/nav-links";

import type { NavLink } from "@/site";

type SiteHeaderProps = { navLinks: NavLink[] };

const watchScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });

  return () => window.removeEventListener("scroll", onChange);
};

export const SiteHeader: React.FC<SiteHeaderProps> = ({ navLinks }) => {
  const pathname = usePathname();

  const mobileLinks = [
    { href: "/", label: "Home" },
    ...navLinks,
    { href: "/contact", label: "Contact" },
  ];

  const isScrolled = useSyncExternalStore(
    watchScroll,
    () => window.scrollY > 8,
    () => false,
  );

  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null);
  const menuOpen = menuOpenOn === pathname;
  const isRaised = isScrolled || menuOpen;

  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpenOn(null);
      menuButton.current?.focus();
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-20 mx-auto w-full max-w-6xl px-2 sm:px-4">
      <div
        className={cn(
          "pointer-events-auto rounded-xl ring-1 transition-[background-color,box-shadow,backdrop-filter,translate] duration-300 ease-out",
          isRaised
            ? "bg-field/70 shadow-glass ring-white/60 backdrop-blur-xl backdrop-saturate-150 [@media(prefers-reduced-transparency:reduce)]:bg-field"
            : "translate-y-1.5 bg-field/0 ring-white/0",
          menuOpen && "bg-field/90",
        )}
      >
        <div className="flex h-14 items-center justify-between gap-4 px-3 sm:px-4">
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-tight whitespace-nowrap sm:text-xl"
          >
            Build by Who
          </Link>
          <div className="flex items-center gap-2 md:gap-5 lg:gap-8">
            <NavLinks links={navLinks} pathname={pathname} />
            <div className="hidden min-[360px]:block">
              <StartLink size="small">Contact us</StartLink>
            </div>
            <button
              ref={menuButton}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpenOn(menuOpen ? null : pathname)}
              className="h-10 cursor-pointer rounded-lg px-3 text-[0.9375rem] font-medium sm:text-base md:hidden"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          hidden={!menuOpen}
          className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto border-t border-ink/10 md:hidden"
        >
          <ul className="divide-y divide-ink/10 px-3 py-1 sm:px-4">
            {mobileLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setMenuOpenOn(null)}
                  className="block py-3.5 font-display text-lg font-medium text-ink-soft aria-[current=page]:text-ink sm:py-4 sm:text-xl"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};
