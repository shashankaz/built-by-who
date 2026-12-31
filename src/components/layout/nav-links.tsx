"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import type { NavLink } from "@/site";

type NavLinksProps = { links: NavLink[]; pathname: string };

export const NavLinks: React.FC<NavLinksProps> = ({ links, pathname }) => {
  const navRef = useRef<HTMLElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const underlined = hovered ?? pathname;

  useEffect(() => {
    const nav = navRef.current;
    const underline = underlineRef.current;
    if (!nav || !underline) return;

    const moveUnderline = () => {
      const link = [...nav.querySelectorAll("a")].find(
        (item) => item.getAttribute("href") === underlined,
      );
      if (!link) {
        underline.style.opacity = "0";
        return;
      }

      const isVisible = underline.style.opacity === "1";
      underline.style.transitionProperty = isVisible
        ? "transform, opacity"
        : "opacity";
      underline.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth})`;
      underline.style.opacity = "1";
    };

    moveUnderline();
    const resizeObserver = new ResizeObserver(moveUnderline);
    resizeObserver.observe(nav);

    return () => resizeObserver.disconnect();
  }, [underlined]);

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      onMouseLeave={() => setHovered(null)}
      className="relative hidden gap-5 md:flex lg:gap-8"
    >
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          onMouseEnter={() => setHovered(href)}
        >
          {label}
        </Link>
      ))}
      <span
        ref={underlineRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 left-0 h-0.5 w-px origin-left bg-accent-deep opacity-0 duration-300 ease-out"
      />
    </nav>
  );
};
