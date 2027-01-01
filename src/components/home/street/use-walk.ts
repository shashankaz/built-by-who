"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const query =
  "(min-width: 700px) and (min-aspect-ratio: 7/5) and (prefers-reduced-motion: no-preference)";

const watch = (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);

  return () => media.removeEventListener("change", onChange);
};

/**
 * On wide screens, scrolling down walks along the street. Everywhere else (phones, reduced motion,
 * no JavaScript) the street is a plain row that you swipe or scroll sideways.
 */
export const useWalk = () => {
  const section = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [length, setLength] = useState(0);
  const isWalking = useSyncExternalStore(
    watch,
    () => window.matchMedia(query).matches,
    () => false,
  );

  useEffect(() => {
    const track = row.current;
    if (!isWalking || !section.current || !track) return;

    const area = section.current;
    let frame = 0;

    const move = () => {
      frame = 0;
      const most = track.scrollWidth - window.innerWidth;
      const walked = Math.min(
        most,
        Math.max(0, -area.getBoundingClientRect().top),
      );
      track.style.transform = `translate3d(${-walked}px, 0, 0)`;
    };
    const measure = () => {
      setLength(track.scrollWidth - window.innerWidth);
      move();
    };
    const plan = () => {
      frame ||= requestAnimationFrame(move);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("scroll", plan, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", plan);
      window.removeEventListener("resize", measure);
      track.style.transform = "";
    };
  }, [isWalking]);

  /** Tab reaches a shop that's out of view: walk to it. */
  const walkTo = (shop: HTMLElement) => {
    if (!isWalking || !section.current || !row.current) return;

    const middle = shop.offsetLeft + shop.offsetWidth / 2;
    const { left, right } = shop.getBoundingClientRect();
    if (left >= 0 && right <= window.innerWidth) return;

    window.scrollTo({
      top: section.current.offsetTop + middle - window.innerWidth / 2,
      behavior: "instant",
    });
  };

  return { section, row, isWalking, length, walkTo };
};
