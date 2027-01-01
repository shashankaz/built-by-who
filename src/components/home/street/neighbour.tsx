"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { cn } from "cn";

import { Clip } from "@/components/work/clip";

import { neighbourWindow } from "@/content/street";
import { conceptLabel, type Site } from "@/content/work";

type NeighbourProps = {
  site: Site;
  isPaused: boolean;
  onFocus: (shop: HTMLElement) => void;
};

const [left, top, width, height] = neighbourWindow.map(
  (part) => `${part * 100}%`,
);

/** One shop on the street. Its lights come on when you reach it, and stay on. */
export const Neighbour: React.FC<NeighbourProps> = ({
  site,
  isPaused,
  onFocus,
}) => {
  const ref = useRef<HTMLLIElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        setIsOpen(true);
        observer.disconnect();
      },
      // Lit once the shop reaches the middle part of the screen.
      { rootMargin: "0px -28% 0px -28%", threshold: 0.1 },
    );
    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      onFocus={() => ref.current && onFocus(ref.current)}
      className="relative w-[118vw] shrink-0 snap-center sm:w-[86vw] wide:w-[calc(100svh*8/7)]"
    >
      <div className="relative aspect-[8/7]">
        {(["dusk", "open"] as const).map((state) => (
          // eslint-disable-next-line @next/next/no-img-element -- already the right size and format
          <img
            key={state}
            src={`/street/row-${site.slug}-${state}.webp`}
            alt=""
            loading="lazy"
            decoding="async"
            className={cn(
              "absolute inset-0 size-full transition-opacity duration-700 ease-out",
              state === "open" && !isOpen && "opacity-0 noscript:opacity-100",
              state === "open" &&
                isOpen &&
                "motion-safe:animate-[lamp_0.9s_linear]",
            )}
          />
        ))}
        <div
          className={cn(
            "absolute overflow-hidden bg-night transition-opacity delay-300 duration-700",
            !isOpen && "opacity-0 noscript:opacity-100",
          )}
          style={{ left, top, width, height }}
        >
          <Clip
            slug={site.slug}
            name={site.name}
            isSmall
            isPaused={isPaused || !isOpen}
          />
        </div>
      </div>
      <div className="mx-auto w-[calc(100vw-2.5rem)] pt-5 sm:w-full sm:px-12 wide:absolute wide:inset-x-0 wide:bottom-0 wide:flex wide:items-end wide:justify-between wide:gap-8 wide:bg-linear-to-t wide:from-night wide:via-night/85 wide:to-transparent wide:px-[12.8%] wide:pt-16 wide:pb-7">
        <div>
          <p className="text-[1.0625rem] text-canvas/85">{conceptLabel}</p>
          <h3 className="mt-1 font-display text-2xl leading-tight sm:text-[1.75rem]">
            {site.line}
          </h3>
        </div>
        <Link
          href={`/work/${site.slug}`}
          className="mt-4 inline-block shrink-0 text-lg font-semibold underline decoration-canvas/50 decoration-2 underline-offset-[6px] transition-colors hover:decoration-canvas wide:mt-0 wide:pb-0.5"
        >
          How we built {site.name}
        </Link>
      </div>
    </li>
  );
};
