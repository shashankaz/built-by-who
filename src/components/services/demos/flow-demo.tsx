"use client";

import { useEffect, useState } from "react";

import { cn } from "cn";

import { Button } from "@/components/ui/button";

import { DemoFrame } from "@/components/services/demos/demo-frame";

import { flowDemo } from "@/content/demos";

const steps = [flowDemo.start, ...flowDemo.jobs];

export const FlowDemo = () => {
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(0);
  const isRunning = run > 0 && done < steps.length;

  useEffect(() => {
    if (run === 0) return;

    const timers = steps.map((_, index) =>
      setTimeout(() => setDone(index + 1), 150 + index * 550),
    );

    return () => timers.forEach(clearTimeout);
  }, [run]);

  return (
    <DemoFrame title={flowDemo.title}>
      <ol className="relative grid gap-3.5">
        <span
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[0.6875rem] w-0.5 bg-canvas/25"
        />
        <span
          aria-hidden="true"
          style={{
            transform: `scaleY(${Math.max(0, done - 1) / (steps.length - 1)})`,
          }}
          className="absolute top-3 bottom-3 left-[0.6875rem] w-0.5 origin-top bg-tungsten transition-transform duration-500 ease-linear"
        />
        {steps.map((step, index) => (
          <li
            key={step}
            className={cn(
              "relative pl-10 text-[1.0625rem] leading-6 transition-colors duration-300 sm:text-lg sm:leading-6",
              index < done ? "font-semibold" : "text-canvas/70",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute left-0 size-6 rounded-full border-[3px] border-petrol transition-colors duration-300",
                index < done ? "bg-tungsten" : "bg-[#56797c]",
              )}
            />
            {step}
          </li>
        ))}
      </ol>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
        <Button
          variant="secondary"
          disabled={isRunning}
          onClick={() => {
            setDone(0);
            setRun(run + 1);
          }}
        >
          {done === steps.length ? flowDemo.again : flowDemo.button}
        </Button>
        <p role="status">{done === steps.length && flowDemo.done}</p>
      </div>
    </DemoFrame>
  );
};
