"use client";

import { useRef, useState } from "react";

import { cn } from "cn";

import { heading, lead } from "@/components/ui/styles";
import { TextLink } from "@/components/ui/text-link";

import { Neighbour } from "@/components/home/street/neighbour";
import { useWalk } from "@/components/home/street/use-walk";
import { usePrefersStill } from "@/components/work/clip";

import { sites } from "@/content/work";

const buttonClass =
  "h-11 cursor-pointer rounded-[3px] border border-canvas/60 bg-night/85 px-4 font-semibold hover:bg-canvas hover:text-ink";

type StepButtonProps = { label: string; path: string; onClick: () => void };

const StepButton: React.FC<StepButtonProps> = ({ label, path, onClick }) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className={cn(buttonClass, "grid w-11 place-items-center px-0")}
  >
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="2.25" />
    </svg>
  </button>
);

type StreetWalkProps = {
  title: string;
  body: string;
  link: string;
};

/** A walk past our five concept sites, each playing in its own shop window. */
export const StreetWalk = ({ title, body, link }: StreetWalkProps) => {
  const { section, row, isWalking, length, walkTo } = useWalk();
  const [isPaused, setIsPaused] = useState(false);
  const isStill = usePrefersStill();
  const shops = useRef<HTMLUListElement>(null);

  /** Moves one shop along. Only for the row that you swipe. */
  const step = (direction: 1 | -1) => {
    const list = shops.current;
    const scroller =
      list && list.scrollWidth > list.clientWidth ? list : row.current;
    const width = list?.firstElementChild?.clientWidth ?? 0;
    scroller?.scrollBy({
      left: direction * width,
      behavior: isStill ? "instant" : "smooth",
    });
  };

  return (
    <section
      ref={section}
      className="relative bg-night text-canvas"
      style={isWalking ? { height: `calc(100svh + ${length}px)` } : undefined}
    >
      <div
        className={cn(
          isWalking ? "sticky top-0 h-svh overflow-clip" : "pb-16 sm:pb-24",
        )}
      >
        <div
          ref={row}
          className={cn(
            "wide:flex",
            isWalking ? "w-max will-change-transform" : "wide:overflow-x-auto",
          )}
        >
          <div className="px-5 pt-20 pb-10 sm:px-8 sm:pt-28 sm:pb-14 wide:flex wide:w-[40vw] wide:shrink-0 wide:flex-col wide:justify-center wide:py-0 wide:pr-10 wide:pl-[max(3rem,calc((100vw-82rem)/2+3rem))]">
            <h2 className={cn(heading, "max-w-[14ch]")}>{title}</h2>
            <p className={cn(lead, "mt-5 max-w-[34ch] text-canvas/85")}>
              {body}
            </p>
            <div className="mt-7">
              <TextLink href="/work">{link}</TextLink>
            </div>
          </div>
          <ul
            ref={shops}
            className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain wide:overflow-visible"
          >
            {sites.map((site) => (
              <Neighbour
                key={site.slug}
                site={site}
                isPaused={isPaused}
                onFocus={walkTo}
              />
            ))}
          </ul>
        </div>
        <div
          className={cn(
            "flex gap-3 noscript:hidden",
            isWalking
              ? "absolute top-[5.75rem] right-6"
              : "mt-8 px-5 sm:px-8 wide:px-12",
          )}
        >
          {!isWalking && (
            <>
              <StepButton
                label="Previous shop"
                path="M12.500 4 6.500 10l6 6"
                onClick={() => step(-1)}
              />
              <StepButton
                label="Next shop"
                path="m7.500 4 6 6-6 6"
                onClick={() => step(1)}
              />
            </>
          )}
          {!isStill && (
            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              className={buttonClass}
            >
              {isPaused ? "Play the windows" : "Pause the windows"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
