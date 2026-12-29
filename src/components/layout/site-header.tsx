"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "cn";

import { StartLink } from "@/components/shared/start-link";
import { container } from "@/components/ui/styles";

import { navLinks } from "@/site";

const mobileLinks = [
  { href: "/", label: "Home" },
  ...navLinks,
  { href: "/contact", label: "Contact" },
];

export const SiteHeader = () => {
  const pathname = usePathname();

  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null);
  const menuOpen = menuOpenOn === pathname;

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
    <header className="fixed inset-x-0 top-0 z-20 border-b border-line bg-canvas">
      <div
        className={cn(
          container,
          "flex h-18 items-center justify-between gap-4",
        )}
      >
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight whitespace-nowrap"
        >
          Built by Who
        </Link>
        <div className="flex items-center gap-2 md:gap-8">
          <nav aria-label="Main" className="hidden gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="text-ink-soft underline decoration-transparent decoration-2 underline-offset-8 transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:decoration-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden min-[360px]:block">
            <StartLink size="small">Contact us</StartLink>
          </div>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpenOn(menuOpen ? null : pathname)}
            className="h-10 cursor-pointer rounded-lg px-3 font-medium md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!menuOpen}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line md:hidden"
      >
        <ul className={cn(container, "divide-y divide-line py-2")}>
          {mobileLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => setMenuOpenOn(null)}
                className="block py-4 font-display text-xl font-medium text-ink-soft aria-[current=page]:text-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
