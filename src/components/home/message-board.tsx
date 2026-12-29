"use client";

import { useEffect, useRef, useState } from "react";

import { MotionConfig, useInView, useReducedMotion } from "motion/react";

import { TextFlippingBoard } from "@/components/ui/text-flipping-board";

import { boardMessages } from "@/content";

const messageInterval = 6000;

export const MessageBoard = () => {
  const boardRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(boardRef, { amount: 0.4 });
  const hasBeenSeen = useInView(boardRef, { amount: 0.4, once: true });

  const prefersReducedMotion = useReducedMotion();
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const timer = setInterval(
      () => setMessageIndex((index) => (index + 1) % boardMessages.length),
      messageInterval,
    );

    return () => clearInterval(timer);
  }, [isInView, prefersReducedMotion]);

  return (
    <div ref={boardRef}>
      <p className="sr-only">{boardMessages.join(" ")}</p>
      <div aria-hidden="true">
        <MotionConfig reducedMotion="user">
          <TextFlippingBoard
            text={hasBeenSeen ? boardMessages[messageIndex] : ""}
            duration={prefersReducedMotion ? 0 : undefined}
          />
        </MotionConfig>
      </div>
    </div>
  );
};
