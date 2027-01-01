"use client";

import { useState } from "react";

import { DemoFrame } from "@/components/services/demos/demo-frame";

import { storeDemo } from "@/content/demos";

const step =
  "grid size-11 cursor-pointer place-items-center rounded-[3px] border border-canvas/50 text-xl leading-none transition-colors hover:border-canvas hover:bg-canvas/10 disabled:cursor-default disabled:opacity-35";

export const StoreDemo = () => {
  const [basket, setBasket] = useState(storeDemo.products.map(() => 0));

  const change = (index: number, by: number) =>
    setBasket(basket.map((count, i) => (i === index ? count + by : count)));

  const total = basket.reduce((sum, count) => sum + count, 0);
  const soldOut = storeDemo.products.filter(
    ({ left }, index) => left === basket[index],
  );

  return (
    <DemoFrame title={storeDemo.title}>
      <ul className="divide-y divide-canvas/20 border-y border-canvas/20">
        {storeDemo.products.map(({ name, left }, index) => {
          const remaining = left - basket[index];

          return (
            <li key={name} className="flex items-center gap-4 py-4">
              <div className="grow">
                <p className="text-lg font-semibold">{name}</p>
                <p className="text-canvas/80">{storeDemo.left(remaining)}</p>
              </div>
              <button
                type="button"
                className={step}
                aria-label={`${storeDemo.remove}: ${name}`}
                disabled={basket[index] === 0}
                onClick={() => change(index, -1)}
              >
                −
              </button>
              <span className="w-5 text-center text-lg font-semibold">
                {basket[index]}
              </span>
              <button
                type="button"
                className={step}
                aria-label={`${storeDemo.add}: ${name}`}
                disabled={remaining === 0}
                onClick={() => change(index, 1)}
              >
                +
              </button>
            </li>
          );
        })}
      </ul>
      <div role="status" className="mt-5 grid gap-2">
        <p className="font-semibold">{storeDemo.basket(total)}</p>
        {soldOut.map(({ name }) => (
          <p
            key={name}
            className="rounded-xl rounded-bl-none bg-canvas px-4 py-2.5 text-ink transition-opacity duration-300 starting:opacity-0"
          >
            {storeDemo.note(name)}
          </p>
        ))}
      </div>
    </DemoFrame>
  );
};
