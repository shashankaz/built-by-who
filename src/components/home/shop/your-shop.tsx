"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "cn";

import { StartLink } from "@/components/shared/start-link";
import { Button } from "@/components/ui/button";
import { container, heading, lead } from "@/components/ui/styles";
import { TextLink } from "@/components/ui/text-link";

import {
  Call,
  NightNotice,
  PaperTrail,
  PhoneSite,
} from "@/components/home/shop/examples";
import { Stage, type Light } from "@/components/home/shop/stage";

import {
  beats,
  emptyBoard,
  longestName,
  opening,
  shopKindList,
  shopKinds,
} from "@/content/shop";
import { setBoard, useBoard } from "@/lib/board";

// Which lights are on while each text passes.
const lights: Light[] = [0, 1, 2, 2, 3, 3];

/** Which text is passing now. Read by the browser itself, so scrolling costs nothing. */
const useStep = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const steps = [...(ref.current?.children ?? [])];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries)
          if (isIntersecting) setStep(steps.indexOf(target));
      },
      { rootMargin: "-62% 0px -37% 0px" },
    );

    steps.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return { ref, step };
};

type BeatProps = {
  id: string;
  title: string;
  body: string;
  link: { href: string; label: string };
  children: React.ReactNode;
};

const Beat: React.FC<BeatProps> = ({ id, title, body, link, children }) => (
  <div
    id={id}
    className="flex min-h-[78svh] flex-col justify-center gap-7 py-12 wide:min-h-[118svh] wide:py-24"
  >
    <div>
      <h2 className={heading}>{title}</h2>
      <p className={cn(lead, "mt-4 max-w-[42ch] text-canvas/85")}>{body}</p>
    </div>
    {children}
    <div>
      <TextLink href={link.href}>{link.label}</TextLink>
    </div>
  </div>
);

export const YourShop = () => {
  const { name: typed, kind, isLit } = useBoard();
  const { ref, step } = useStep();

  const name = typed.trim() || emptyBoard;
  const example = shopKinds[kind];
  const light = Math.max(lights[step], isLit ? 1 : 0) as Light;
  const shared = { example, name };

  return (
    <section className="relative bg-night text-canvas">
      <div
        aria-hidden="true"
        className="sticky top-0 z-10 h-[46svh] overflow-hidden wide:h-svh"
      >
        <Stage light={light} isOpen={step === 5} name={name} kind={kind} />
        <div className="absolute inset-x-0 bottom-0 h-10 bg-linear-to-b from-transparent to-night wide:inset-y-0 wide:right-auto wide:h-auto wide:w-[44%] wide:bg-linear-to-r wide:from-night/85 wide:via-night/65 wide:via-55% wide:to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-night/75 to-transparent" />
      </div>

      <div
        className={cn(
          container,
          "relative wide:pointer-events-none wide:z-20 wide:-mt-[100svh]",
        )}
      >
        <div
          ref={ref}
          className="wide:w-[min(32vw,31rem)] wide:*:pointer-events-auto"
        >
          <div className="flex min-h-[54svh] flex-col justify-center pt-2 pb-10 wide:min-h-svh wide:pt-24 wide:pb-16">
            <h1 className="font-display text-[2.5rem] leading-[0.98] tracking-[-0.015em] sm:text-6xl wide:text-[clamp(2.75rem,5.4vw,5.75rem)]">
              {opening.title}
            </h1>
            <p className={cn(lead, "mt-3 text-canvas/85 wide:mt-5")}>
              {opening.body}
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                setBoard({ isLit: true });
                if (document.activeElement instanceof HTMLElement)
                  document.activeElement.blur();
              }}
              className="mt-5 wide:mt-8"
            >
              <label htmlFor="board-name" className="font-semibold">
                {opening.nameLabel}
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="board-name"
                  type="text"
                  value={typed}
                  maxLength={longestName}
                  autoComplete="organization"
                  enterKeyHint="go"
                  spellCheck={false}
                  onChange={(event) => setBoard({ name: event.target.value })}
                  className="h-13 w-full min-w-0 rounded-[3px] bg-canvas px-4 text-lg font-semibold text-ink outline-offset-3 outline-tungsten"
                />
                <Button type="submit">{opening.button}</Button>
              </div>

              <fieldset className="mt-5">
                <legend className="font-semibold">{opening.kindLabel}</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {shopKindList.map(({ value, label }) => (
                    <label
                      key={value}
                      className="cursor-pointer rounded-[3px] border border-canvas/45 px-3.5 py-1.5 font-medium transition-colors hover:border-canvas has-checked:border-canvas has-checked:bg-canvas has-checked:text-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-tungsten"
                    >
                      <input
                        type="radio"
                        name="kind"
                        value={value}
                        checked={kind === value}
                        onChange={() => setBoard({ kind: value })}
                        className="sr-only"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </form>
            <p className="mt-4 max-w-[44ch] text-[0.9375rem] text-canvas/75">
              {opening.privacy}
            </p>
          </div>

          <Beat id="website" {...beats.website}>
            <PhoneSite {...shared} />
          </Beat>

          <Beat
            id="night"
            title={beats.night.title(example.night.event)}
            body={beats.night.body}
            link={beats.night.link}
          >
            <NightNotice {...shared} />
          </Beat>

          <Beat id="call" {...beats.call}>
            <Call {...shared} isOn={step >= 3} />
          </Beat>

          <Beat
            id="back"
            title={beats.back.title}
            body={beats.back.body(example.back.one)}
            link={beats.back.link}
          >
            <PaperTrail {...shared} isOn={step >= 4} />
          </Beat>

          <div className="flex min-h-[54svh] flex-col items-start justify-center gap-8 pt-6 pb-20 wide:min-h-svh">
            <h2 className={heading}>{beats.end.title}</h2>
            <StartLink>{beats.end.button}</StartLink>
          </div>
        </div>
      </div>
    </section>
  );
};
