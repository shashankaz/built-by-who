"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "cn";

import { StartLink } from "@/components/shared/start-link";
import { Signature } from "@/components/ui/signature";
import { container } from "@/components/ui/styles";

import { navLinks } from "@/site";

const watchScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });

  return () => window.removeEventListener("scroll", onChange);
};

export const SiteHeader = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const isScrolled = useSyncExternalStore(
    watchScroll,
    () => window.scrollY > 24,
    () => false,
  );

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
    <header
      className={cn(
        "inset-x-0 top-0 z-30 text-canvas transition-colors duration-300",
        isHome ? "fixed noscript:absolute" : "sticky",
        // On the home page the bar is part of the evening until the page moves.
        isHome && !isScrolled && !menuOpen ? "bg-night/0" : "bg-night",
      )}
    >
      <div
        className={cn(
          container,
          "flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]",
        )}
      >
        <Link href="/" aria-label="Build by Who, home page">
          <Signature className="text-[1.375rem] sm:text-2xl" />
        </Link>

        <div className="flex items-center gap-1 md:gap-8">
          <nav aria-label="Main" className="hidden gap-7 md:flex lg:gap-9">
            {navLinks.map(({ href, label }) => {
              const isHere =
                pathname === href || pathname.startsWith(`${href}/`);

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isHere ? "page" : undefined}
                  className="py-2 text-[1.0625rem] font-medium underline decoration-transparent decoration-2 underline-offset-8 transition-colors hover:decoration-canvas/60 aria-[current=page]:decoration-canvas"
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden min-[380px]:block">
            <StartLink size="small">Start a project</StartLink>
          </div>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpenOn(menuOpen ? null : pathname)}
            className="-mr-3 h-11 cursor-pointer px-3 font-semibold md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Menu"
        hidden={!menuOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-canvas/20 md:hidden"
      >
        <ul className={cn(container, "divide-y divide-canvas/15 pb-4")}>
          {[...navLinks, { href: "/contact", label: "Start a project" }].map(
            (link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setMenuOpenOn(null)}
                  className="block py-3.5 font-display text-[1.75rem] leading-tight aria-[current=page]:text-tungsten"
                >
                  {link.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
    </header>
  );
};
