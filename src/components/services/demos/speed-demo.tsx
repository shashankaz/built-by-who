"use client";

import { useEffect, useState } from "react";

import { cn } from "cn";

import { Button } from "@/components/ui/button";

import { DemoFrame } from "@/components/services/demos/demo-frame";

import { speedDemo } from "@/content/demos";
import { shopKinds } from "@/content/shop";

const { headline, items, button } = shopKinds.clinic.site;
const slowSeconds = 6;

type ScreenProps = { label: string; isOpen: boolean; isWaiting: boolean };

const Screen: React.FC<ScreenProps> = ({ label, isOpen, isWaiting }) => (
  <figure>
    <div className="relative h-56 overflow-hidden rounded-xl bg-canvas p-4 text-ink ring-6 ring-night">
      <div
        className={cn(
          "transition-opacity duration-300",
          !isOpen && "opacity-0",
        )}
      >
        <p className="font-display text-xl leading-tight">{headline}</p>
        <p className="mt-3 rounded-[3px] bg-petrol py-1.5 text-center text-sm font-semibold text-canvas">
          {button}
        </p>
        <ul className="mt-2 divide-y divide-line text-sm">
          {items.map((item) => (
            <li key={item} className="py-1.5">
              {item}
            </li>
          ))}
        </ul>
      </div>
      {isWaiting && (
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-sm text-ink-soft">
          <span className="size-6 animate-spin rounded-full border-2 border-line border-t-ink-soft" />
          {speedDemo.waiting}
        </div>
      )}
    </div>
    <figcaption className="mt-4 text-center font-semibold">{label}</figcaption>
  </figure>
);

export const SpeedDemo = () => {
  const [run, setRun] = useState(0);
  const [stage, setStage] = useState<"closed" | "fast" | "both">("both");

  useEffect(() => {
    if (run === 0) return;

    const fast = setTimeout(() => setStage("fast"), 350);
    const slow = setTimeout(() => setStage("both"), slowSeconds * 1000);

    return () => {
      clearTimeout(fast);
      clearTimeout(slow);
    };
  }, [run]);

  const isRunning = run > 0 && stage !== "both";

  return (
    <DemoFrame title={speedDemo.title}>
      <div className="grid grid-cols-2 gap-5 px-1.5 sm:gap-8">
        <Screen
          label={speedDemo.slow}
          isOpen={stage === "both"}
          isWaiting={isRunning}
        />
        <Screen
          label={speedDemo.fast}
          isOpen={stage !== "closed"}
          isWaiting={false}
        />
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
        <Button
          variant="secondary"
          disabled={isRunning}
          onClick={() => {
            setStage("closed");
            setRun(run + 1);
          }}
        >
          {run > 0 && !isRunning ? speedDemo.again : speedDemo.button}
        </Button>
        <p role="status">{run > 0 && !isRunning && speedDemo.after}</p>
      </div>
    </DemoFrame>
  );
};
