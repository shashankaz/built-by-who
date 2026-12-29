"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "cn";
import {
  animate,
  AnimatePresence,
  motion,
  stagger,
  useInView,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
  type Variants,
} from "motion/react";

type RotatingTextProps = {
  texts: string[];
  label: string;
  interval?: number;
  className?: string;
};

const widthSpring = { type: "spring", damping: 34, stiffness: 320 } as const;

const wordVariants: Variants = {
  below: {},
  shown: { transition: { delayChildren: stagger(0.025, { from: "last" }) } },
  above: { transition: { delayChildren: stagger(0.015, { from: "last" }) } },
};

const letterVariants: Variants = {
  below: { y: "100%", opacity: 0 },
  shown: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", damping: 25, stiffness: 300 },
  },
  above: {
    y: "-110%",
    opacity: 0,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

export const RotatingText: React.FC<RotatingTextProps> = ({
  texts,
  label,
  interval = 2800,
  className,
}) => {
  const blockRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);

  const [index, setIndex] = useState(0);
  const [isHeld, setIsHeld] = useState(false);

  const width = useMotionValue<number | string>("auto");
  const isInView = useInView(blockRef);
  const prefersReducedMotion = useReducedMotion();
  const isPaused = !isInView || isHeld || prefersReducedMotion;

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(
      () => setIndex((current) => (current + 1) % texts.length),
      interval,
    );

    return () => clearInterval(timer);
  }, [isPaused, interval, texts.length]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    let controls: AnimationPlaybackControls | undefined;
    let hasFitted = false;

    const observer = new ResizeObserver(([entry]) => {
      const target = Math.ceil(entry.contentRect.width);
      controls?.stop();

      if (hasFitted) {
        controls = animate(width, target, widthSpring);
      } else {
        hasFitted = true;
        width.set(target);
      }
    });
    observer.observe(content);

    return () => {
      observer.disconnect();
      controls?.stop();
    };
  }, [width]);

  return (
    <>
      <span className="sr-only motion-reduce:not-sr-only">{label}</span>
      <motion.span
        ref={blockRef}
        aria-hidden="true"
        onHoverStart={() => setIsHeld(true)}
        onHoverEnd={() => setIsHeld(false)}
        style={{ width }}
        className={cn(
          "box-content inline-flex justify-center overflow-hidden rounded-[0.18em] bg-ink px-[0.22em] pt-[0.03em] pb-[0.09em] text-canvas motion-reduce:hidden",
          className,
        )}
      >
        <span ref={contentRef} className="flex shrink-0 whitespace-pre">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={index}
              variants={wordVariants}
              initial="below"
              animate="shown"
              exit="above"
              className="flex"
            >
              {[...texts[index]].map((letter, position) => (
                <motion.span
                  key={position}
                  data-letter={letter}
                  variants={letterVariants}
                  className="inline-block before:content-[attr(data-letter)]"
                />
              ))}
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.span>
    </>
  );
};
