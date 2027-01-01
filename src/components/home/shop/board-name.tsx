"use client";

import { useEffect, useState } from "react";

import { cn } from "cn";

type BoardNameProps = {
  name: string;
  /** How long a name may get, in letter heights, before it breaks into two lines. */
  breakAt?: number;
  /** The largest letters in two lines, as a percentage of the board's height. */
  twoLineSize?: number;
  className?: string;
};

type Fit = { lines: string[]; widest: number };

// Until the letters are measured, assume an average width. It keeps the first picture close to the final one.
const guess = (text: string) => [...text].length * 0.56;

const splitInTwo = (text: string, measure: (text: string) => number): Fit => {
  const words = text.split(" ");
  let best: Fit = { lines: [text], widest: measure(text) };

  for (let cut = 1; cut < words.length; cut++) {
    const lines = [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
    const widest = Math.max(...lines.map(measure));
    if (widest < best.widest) best = { lines, widest };
  }

  return best;
};

// One line while it's readable, two when that would make the letters bigger.
const fitName = (
  name: string,
  breakAt: number,
  measure: (text: string) => number,
): Fit => {
  const one = { lines: [name], widest: measure(name) };
  if (one.widest < breakAt) return one;

  const two = splitInTwo(name, measure);
  return two.lines.length === 2 ? two : one;
};

/** The visitor's name, painted as large as its board allows. The parent needs `@container-size`. */
export const BoardName: React.FC<BoardNameProps> = ({
  name,
  breakAt = 9,
  twoLineSize = 42,
  className,
}) => {
  const [fit, setFit] = useState<Fit & { name: string }>();

  useEffect(() => {
    const context = document.createElement("canvas").getContext("2d");
    const family = getComputedStyle(document.documentElement)
      .getPropertyValue("--font-rozha")
      .trim();
    if (!context || !family) return;

    let isCurrent = true;
    const font = `100px ${family}`;

    const update = () => {
      if (!isCurrent) return;
      context.font = font;
      const measure = (text: string) => context.measureText(text).width / 100;
      setFit({ ...fitName(name, breakAt, measure), name });
    };

    // Hindi letters load the first time they're needed, and change the width when they arrive.
    document.fonts.load(font, name).then(update, update);

    return () => {
      isCurrent = false;
    };
  }, [name, breakAt]);

  const { lines, widest } =
    fit?.name === name ? fit : fitName(name, breakAt, guess);

  return (
    <span
      className={cn("block text-center font-display leading-[1.02]", className)}
      style={{
        fontSize: `min(${lines.length === 1 ? 60 : twoLineSize}cqh, ${86 / Math.max(widest, 0.5)}cqw)`,
      }}
    >
      {lines.map((line, index) => (
        <span key={index} className="block whitespace-nowrap">
          {line}{" "}
        </span>
      ))}
    </span>
  );
};
