"use client";

import { useState } from "react";

import { DemoFrame } from "@/components/services/demos/demo-frame";

import { appDemo } from "@/content/demos";

const { features, most } = appDemo;

export const AppDemo = () => {
  const [chosen, setChosen] = useState<string[]>([]);
  const isFull = chosen.length === most;

  const toggle = (feature: string) =>
    setChosen(
      chosen.includes(feature)
        ? chosen.filter((item) => item !== feature)
        : [...chosen, feature],
    );

  return (
    <DemoFrame title={appDemo.title}>
      <p className="max-w-[46ch] text-canvas/85">{appDemo.body}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {features.map((feature) => {
          const isChosen = chosen.includes(feature);

          return (
            <button
              key={feature}
              type="button"
              aria-pressed={isChosen}
              disabled={isFull && !isChosen}
              onClick={() => toggle(feature)}
              className="min-h-11 cursor-pointer rounded-[3px] border border-canvas/45 px-3.5 py-1.5 font-medium transition-colors hover:border-canvas disabled:cursor-default disabled:opacity-40 aria-pressed:border-canvas aria-pressed:bg-canvas aria-pressed:text-ink"
            >
              {feature}
            </button>
          );
        })}
      </div>
      <dl className="mt-auto grid grid-cols-2 gap-6 pt-7">
        <div>
          <dt className="font-semibold text-tungsten">{appDemo.now}</dt>
          <dd className="mt-1.5 min-h-21 text-lg leading-snug font-semibold">
            {chosen.length === 0 ? (
              <span className="font-normal text-canvas/75">
                {appDemo.empty}
              </span>
            ) : (
              chosen.map((feature) => (
                <span key={feature} className="block">
                  {feature}
                </span>
              ))
            )}
          </dd>
        </div>
        <div>
          <dt className="font-semibold">{appDemo.later}</dt>
          <dd className="mt-1.5 leading-snug text-canvas/75">
            {features.filter((item) => !chosen.includes(item)).join(", ")}
          </dd>
        </div>
      </dl>
      <p role="status" className="min-h-6">
        {isFull && appDemo.full}
      </p>
    </DemoFrame>
  );
};
