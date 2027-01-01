"use client";

import { cn } from "cn";

import { smallHeading } from "@/components/ui/styles";

import { BoardName } from "@/components/home/shop/board-name";

import { steps } from "@/content";
import { emptyBoard } from "@/content/shop";
import { useBoard } from "@/lib/board";

const letters =
  "absolute inset-0 grid place-items-center text-transparent [-webkit-text-stroke:1.5px_var(--color-petrol)]";
const painted =
  "absolute inset-0 grid place-items-center text-petrol [text-shadow:0.036em_0.036em_0_#86a9a8]";

/** The four steps, shown as one sign being painted: pencil, outline, half filled, finished. */
export const FourBoards = () => {
  const { name: typed } = useBoard();
  const name = typed.trim() || emptyBoard;

  return (
    <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title}>
          <div
            aria-hidden="true"
            className={cn(
              "@container-size relative aspect-[2.6] overflow-hidden rounded-[2px] border-[5px] border-petrol bg-[#ece6d2]",
              index === 3 &&
                "bg-[radial-gradient(ellipse_at_25%_-20%,#fff6dc,transparent_60%),radial-gradient(ellipse_at_75%_-20%,#fff6dc,transparent_60%)]",
            )}
          >
            {index < 3 && (
              <span className="absolute inset-x-0 top-[30%] h-[42%] border-y border-dashed border-ink/25" />
            )}
            {index === 0 && (
              <div className="absolute inset-0 grid place-items-center text-transparent opacity-55 [-webkit-text-stroke:1px_#55605c]">
                <BoardName name={name} />
              </div>
            )}
            {(index === 1 || index === 2) && (
              <div className={letters}>
                <BoardName name={name} />
              </div>
            )}
            {index >= 2 && (
              <div
                className={cn(
                  painted,
                  index === 2 && "[clip-path:inset(0_46%_0_0)]",
                )}
              >
                <BoardName name={name} />
              </div>
            )}
          </div>
          <h3 className={cn(smallHeading, "mt-5")}>{step.title}</h3>
          <p className="mt-2 max-w-[34ch] leading-relaxed text-ink-soft">
            {step.body}
          </p>
        </li>
      ))}
    </ol>
  );
};
