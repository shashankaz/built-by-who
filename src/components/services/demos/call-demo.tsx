"use client";

import { useState } from "react";

import { DemoFrame } from "@/components/services/demos/demo-frame";

import { callDemo } from "@/content/demos";
import { beats } from "@/content/shop";

const agentLine =
  "max-w-[90%] rounded-xl rounded-bl-none bg-canvas px-4 py-2.5 leading-snug text-ink";

export const CallDemo = () => {
  const [asked, setAsked] = useState<number | null>(null);
  const question = asked === null ? undefined : callDemo.questions[asked];

  return (
    <DemoFrame title={callDemo.title}>
      <div aria-live="polite" className="grid gap-2.5">
        <p className={agentLine}>
          <span className="sr-only">{beats.call.agent}: </span>
          {callDemo.hello}
        </p>
        {question && (
          <div key={asked} className="grid gap-2.5">
            <p className="max-w-[90%] justify-self-end rounded-xl rounded-br-none px-4 py-2.5 leading-snug ring-1 ring-canvas/40 transition-opacity duration-300 starting:opacity-0">
              <span className="sr-only">{beats.call.caller}: </span>
              {question.asks}
            </p>
            <p
              className={`${agentLine} transition-[opacity,translate] delay-500 duration-500 starting:translate-y-2 starting:opacity-0`}
            >
              <span className="sr-only">{beats.call.agent}: </span>
              {question.answers}
            </p>
          </div>
        )}
      </div>
      <ul className="mt-auto grid gap-2 pt-7">
        {callDemo.questions.map(({ asks }, index) => (
          <li key={asks}>
            <button
              type="button"
              aria-pressed={asked === index}
              onClick={() => setAsked(index)}
              className="min-h-11 w-full cursor-pointer rounded-[3px] border border-canvas/45 px-4 py-2 text-left font-medium transition-colors hover:border-canvas hover:bg-canvas/8 aria-pressed:border-tungsten"
            >
              {asks}
            </button>
          </li>
        ))}
      </ul>
    </DemoFrame>
  );
};
