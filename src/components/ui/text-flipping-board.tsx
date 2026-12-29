"use client";

import React, { useEffect, useMemo, useRef } from "react";

import { cn } from "cn";

const FLAP_CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$()-+&=;:'\"%,./?°";

const BOARD_ROWS = 6;
const BOARD_COLS = 22;

const BASE_COL_DELAY = 30;
const BASE_ROW_DELAY = 20;
const BASE_STEP_MS = 55;
const BASE_FLIP_S = 0.35;
const BASE_TOTAL_S =
  ((BOARD_COLS - 1) * BASE_COL_DELAY +
    (BOARD_ROWS - 1) * BASE_ROW_DELAY +
    8 * BASE_STEP_MS) /
  1000;

type AccentColor = {
  top: string;
  bottom: string;
  text: string;
};

const ACCENT_COLORS: AccentColor[] = [
  { top: "bg-red-600", bottom: "bg-red-700", text: "text-white" },
  { top: "bg-orange-500", bottom: "bg-orange-600", text: "text-white" },
  { top: "bg-yellow-400", bottom: "bg-yellow-500", text: "text-neutral-900" },
  { top: "bg-green-600", bottom: "bg-green-700", text: "text-white" },
  { top: "bg-blue-600", bottom: "bg-blue-700", text: "text-white" },
  { top: "bg-violet-600", bottom: "bg-violet-700", text: "text-white" },
  { top: "bg-white", bottom: "bg-neutral-100", text: "text-neutral-900" },
];

const CELL_TEXT_STYLE: React.CSSProperties = {
  fontSize: "clamp(6px, 2vw, 22px)",
  lineHeight: 1,
};

type Face = { char: string; accent: AccentColor | null };

const BLANK: Face = { char: " ", accent: null };

const STATIC_BG = "bg-neutral-200/80 dark:bg-neutral-900";
const FLAP_BG = "bg-neutral-100 dark:bg-neutral-800";
const FACE_TEXT = "text-neutral-800 dark:text-white";

const TOP_HALF =
  "absolute inset-x-0 top-0 h-[calc(50%-0.5px)] overflow-hidden rounded-t-[3px]";
const BOTTOM_HALF =
  "absolute inset-x-0 bottom-0 h-[calc(50%-0.5px)] overflow-hidden rounded-b-[3px]";
const TOP_FLAP = cn(TOP_HALF, "z-10 origin-bottom backface-hidden");
const BOTTOM_FLAP = cn(BOTTOM_HALF, "z-10 origin-top backface-hidden");

const LETTER =
  "absolute inset-x-0 flex h-[200%] items-center justify-center font-mono font-bold tracking-wide select-none";
const SHADE = "pointer-events-none absolute inset-0";

const toLabel = (char: string) => (char === " " ? "\u00A0" : char);

const paint = (
  half: HTMLElement,
  shape: string,
  { char, accent }: Face,
  side: "top" | "bottom",
  plainBg: string,
) => {
  half.className = cn(
    shape,
    accent?.[side] ?? plainBg,
    accent?.text ?? FACE_TEXT,
  );
  const letter = half.firstElementChild;
  if (letter) letter.textContent = toLabel(char);
};

type FlapCellProps = {
  target: string;
  delay: number;
  stepMs: number;
  flipDuration: number;
};

const FlapCellContent: React.FC<FlapCellProps> = ({
  target,
  delay,
  stepMs,
  flipDuration,
}) => {
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const topFlapRef = useRef<HTMLDivElement>(null);
  const topShadeRef = useRef<HTMLDivElement>(null);
  const bottomFlapRef = useRef<HTMLDivElement>(null);
  const bottomShadeRef = useRef<HTMLDivElement>(null);
  const faceRef = useRef<Face>(BLANK);

  useEffect(() => {
    const top = topRef.current;
    const bottom = bottomRef.current;
    const sheen = sheenRef.current;
    const topFlap = topFlapRef.current;
    const topShade = topShadeRef.current;
    const bottomFlap = bottomFlapRef.current;
    const bottomShade = bottomShadeRef.current;
    if (
      !top ||
      !bottom ||
      !sheen ||
      !topFlap ||
      !topShade ||
      !bottomFlap ||
      !bottomShade
    )
      return;

    const char = FLAP_CHARS.includes(target.toUpperCase())
      ? target.toUpperCase()
      : " ";
    const finalFace: Face = { char, accent: null };

    let timer: ReturnType<typeof setTimeout> | undefined;
    let animations: Animation[] = [];

    const settle = () => {
      topFlap.hidden = true;
      bottomFlap.hidden = true;
      sheen.style.opacity = "0";
      animations.forEach((animation) => animation.cancel());
      animations = [];
      paint(top, TOP_HALF, faceRef.current, "top", STATIC_BG);
      paint(bottom, BOTTOM_HALF, faceRef.current, "bottom", STATIC_BG);
    };

    const shuffle = () => {
      const next: Face = {
        char: FLAP_CHARS[
          1 + Math.floor(Math.random() * (FLAP_CHARS.length - 1))
        ],
        accent:
          Math.random() < 0.2
            ? ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)]
            : null,
      };
      paint(top, TOP_HALF, faceRef.current, "top", FLAP_BG);
      paint(bottom, BOTTOM_HALF, next, "bottom", STATIC_BG);
      sheen.style.opacity = "0.45";
      faceRef.current = next;
    };

    const land = () => {
      const duration = flipDuration * 1000;
      const drop = { duration: duration * 0.85, delay: duration * 0.5 };

      paint(topFlap, TOP_FLAP, faceRef.current, "top", FLAP_BG);
      paint(bottomFlap, BOTTOM_FLAP, finalFace, "bottom", STATIC_BG);
      faceRef.current = finalFace;
      paint(top, TOP_HALF, finalFace, "top", STATIC_BG);
      paint(bottom, BOTTOM_HALF, finalFace, "bottom", STATIC_BG);
      topFlap.hidden = false;
      bottomFlap.hidden = false;

      animations = [
        topFlap.animate(
          { transform: ["rotateX(0deg)", "rotateX(-100deg)"] },
          {
            duration,
            easing: "cubic-bezier(0.55, 0.055, 0.675, 0.19)",
            fill: "both",
          },
        ),
        topShade.animate({ opacity: [0, 0.6] }, { duration, fill: "both" }),
        bottomFlap.animate(
          { transform: ["rotateX(90deg)", "rotateX(0deg)"] },
          {
            ...drop,
            easing: "cubic-bezier(0.33, 1.55, 0.64, 1)",
            fill: "both",
          },
        ),
        bottomShade.animate({ opacity: [0.4, 0] }, { ...drop, fill: "both" }),
        sheen.animate(
          { opacity: [0.5, 0] },
          { duration: duration * 1.3, easing: "ease-out", fill: "both" },
        ),
      ];
      timer = setTimeout(settle, duration * 1.35);
    };

    const stop = () => {
      clearTimeout(timer);
      settle();
    };

    if (char === faceRef.current.char && !faceRef.current.accent) return;

    if (stepMs === 0) {
      faceRef.current = finalFace;
      settle();
      return;
    }

    let stepsLeft =
      char === " "
        ? 7 + Math.floor(Math.random() * 8)
        : 24 + Math.floor(Math.random() * 15);

    const step = () => {
      if (stepsLeft === 0) {
        land();
        return;
      }
      stepsLeft -= 1;
      shuffle();
      timer = setTimeout(step, stepMs);
    };

    timer = setTimeout(step, delay);

    return stop;
  }, [target, delay, stepMs, flipDuration]);

  const blank = toLabel(BLANK.char);

  return (
    <div className="flex aspect-3/6 flex-col overflow-hidden rounded-[2px] border border-neutral-300 contain-content md:rounded-[3px] md:border-2 dark:border-black">
      <div className="relative flex-1 perspective-dramatic">
        <div className="absolute inset-0 z-40 hidden flex-row items-center justify-center md:flex">
          <div className="h-1/2 w-px rounded-tr-sm rounded-br-sm bg-neutral-300 dark:bg-black" />
          <div className="flex h-px flex-1 bg-neutral-300 dark:bg-black" />
          <div className="h-1/2 w-px rounded-tl-sm rounded-bl-sm bg-neutral-300 dark:bg-black" />
        </div>

        <div ref={topRef} className={cn(TOP_HALF, STATIC_BG, FACE_TEXT)}>
          <div className={cn(LETTER, "top-0")} style={CELL_TEXT_STYLE}>
            {blank}
          </div>
        </div>

        <div ref={bottomRef} className={cn(BOTTOM_HALF, STATIC_BG, FACE_TEXT)}>
          <div className={cn(LETTER, "bottom-0")} style={CELL_TEXT_STYLE}>
            {blank}
          </div>
          <div
            ref={sheenRef}
            className={cn(
              SHADE,
              "bg-[linear-gradient(to_bottom,rgba(255,255,255,0.8),transparent_60%)] opacity-0 dark:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.8),transparent_60%)]",
            )}
          />
        </div>

        <div
          ref={topFlapRef}
          hidden
          className={cn(TOP_FLAP, FLAP_BG, FACE_TEXT)}
        >
          <div className={cn(LETTER, "top-0")} style={CELL_TEXT_STYLE}>
            {blank}
          </div>
          <div
            ref={topShadeRef}
            className={cn(
              SHADE,
              "bg-[linear-gradient(to_bottom,rgba(255,255,255,0),rgba(255,255,255,1))] dark:bg-[linear-gradient(to_bottom,rgba(0,0,0,0),rgba(0,0,0,1))]",
            )}
          />
        </div>

        <div
          ref={bottomFlapRef}
          hidden
          className={cn(BOTTOM_FLAP, STATIC_BG, FACE_TEXT)}
        >
          <div className={cn(LETTER, "bottom-0")} style={CELL_TEXT_STYLE}>
            {blank}
          </div>
          <div
            ref={bottomShadeRef}
            className={cn(
              SHADE,
              "bg-[linear-gradient(to_top,rgba(255,255,255,0),rgba(255,255,255,0.6))] dark:bg-[linear-gradient(to_top,rgba(0,0,0,0),rgba(0,0,0,0.6))]",
            )}
          />
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-px -translate-y-[0.5px] bg-neutral-400/50 dark:bg-black/50" />
      </div>

      <div className="h-2 w-full bg-[repeating-linear-gradient(to_bottom,currentColor_0,currentColor_1px,transparent_1px,transparent_0.15rem)] mask-t-from-50% text-neutral-400 opacity-20 md:h-4 md:bg-[repeating-linear-gradient(to_bottom,currentColor_0,currentColor_1px,transparent_1px,transparent_0.2rem)] dark:text-black dark:opacity-100" />
    </div>
  );
};

const FlapCell = React.memo(
  FlapCellContent,
  (prevProps, nextProps) =>
    prevProps.target === nextProps.target &&
    prevProps.delay === nextProps.delay &&
    prevProps.stepMs === nextProps.stepMs &&
    prevProps.flipDuration === nextProps.flipDuration,
);

const COLOR_MAP: Record<string, string> = {
  "{R}": "#D32F2F",
  "{O}": "#F57C00",
  "{Y}": "#FBC02D",
  "{G}": "#43A047",
  "{B}": "#1E88E5",
  "{V}": "#8E24AA",
  "{W}": "#FAFAFA",
};

type ColorCellProps = { color: string };

const ColorCellContent: React.FC<ColorCellProps> = ({ color }) => {
  return (
    <div
      className="aspect-3/5 rounded-[3px] border-2 border-neutral-300 dark:border-black"
      style={{ backgroundColor: color }}
    />
  );
};

const ColorCell = React.memo(ColorCellContent);

type ParsedCell =
  { type: "char"; value: string } | { type: "color"; hex: string };

const parseRow = (row: string): ParsedCell[] => {
  const cells: ParsedCell[] = [];
  let i = 0;
  while (i < row.length) {
    if (row[i] === "{" && i + 2 < row.length && row[i + 2] === "}") {
      const code = row.substring(i, i + 3);
      if (COLOR_MAP[code]) {
        cells.push({ type: "color", hex: COLOR_MAP[code] });
        i += 3;
        continue;
      }
    }
    cells.push({ type: "char", value: row[i] });
    i++;
  }
  return cells;
};

const wrapParagraph = (paragraph: string, maxCols: number): string[] => {
  const lines: string[] = [];
  const words = paragraph.split(/[ \t]+/).filter(Boolean);
  let currentLine = "";

  for (const word of words) {
    if (word.length > maxCols) {
      if (currentLine) {
        lines.push(currentLine);
        currentLine = "";
      }
      lines.push(word.slice(0, maxCols));
      continue;
    }

    if (!currentLine) {
      currentLine = word;
    } else if (currentLine.length + 1 + word.length <= maxCols) {
      currentLine += " " + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine) lines.push(currentLine);
  return lines;
};

const wrapText = (input: string, maxCols: number): string[] =>
  input
    .split("\n")
    .flatMap((paragraph) =>
      paragraph.trim() === "" ? [""] : wrapParagraph(paragraph, maxCols),
    );

export interface TextFlippingBoardProps {
  rows?: string[];
  text?: string;
  className?: string;
  duration?: number;
}

export const TextFlippingBoard: React.FC<TextFlippingBoardProps> = ({
  rows,
  text,
  className,
  duration = BASE_TOTAL_S,
}) => {
  const scale = duration / BASE_TOTAL_S;
  const colDelay = BASE_COL_DELAY * scale;
  const rowDelay = BASE_ROW_DELAY * scale;
  const stepMs = BASE_STEP_MS * scale;
  const flipDur = Math.min(0.6, Math.max(0.15, BASE_FLIP_S * scale));

  const board = useMemo(() => {
    const grid: ParsedCell[][] = Array.from({ length: BOARD_ROWS }, () =>
      Array.from({ length: BOARD_COLS }, () => ({
        type: "char" as const,
        value: " ",
      })),
    );

    if (text) {
      const lines = wrapText(text, BOARD_COLS).slice(0, BOARD_ROWS);
      const startRow = Math.max(0, Math.floor((BOARD_ROWS - lines.length) / 2));
      lines.forEach((line, i) => {
        const row = startRow + i;
        if (row >= BOARD_ROWS) return;
        const parsed = parseRow(line);
        const startCol = Math.max(
          0,
          Math.floor((BOARD_COLS - parsed.length) / 2),
        );
        parsed.forEach((cell, c) => {
          if (startCol + c < BOARD_COLS) {
            grid[row][startCol + c] = cell;
          }
        });
      });
    } else if (rows) {
      rows.forEach((row, r) => {
        if (r >= BOARD_ROWS) return;
        const parsed = parseRow(row);
        parsed.forEach((cell, c) => {
          if (c < BOARD_COLS) {
            grid[r][c] = cell;
          }
        });
      });
    }

    return grid;
  }, [rows, text]);

  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-3xl rounded-xl bg-neutral-100 p-2 shadow-xl md:rounded-2xl md:p-4 dark:bg-neutral-900 dark:shadow-[0_20px_70px_-15px_rgba(0,0,0,0.6)]",
        className,
      )}
    >
      <div
        className="grid gap-px md:gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${BOARD_COLS}, 1fr)` }}
      >
        {board.map((row, r) =>
          row.map((cell, c) =>
            cell.type === "color" ? (
              <ColorCell key={`${r}-${c}`} color={cell.hex} />
            ) : (
              <FlapCell
                key={`${r}-${c}`}
                target={cell.value}
                delay={c * colDelay + r * rowDelay}
                stepMs={stepMs}
                flipDuration={flipDur}
              />
            ),
          ),
        )}
      </div>
    </div>
  );
};
