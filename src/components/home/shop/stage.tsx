"use client";

import { useEffect, useState } from "react";

import { cn } from "cn";

import { Signature } from "@/components/ui/signature";

import { BoardName } from "@/components/home/shop/board-name";

import type { ShopKind } from "@/content/shop";
import { street, type Area } from "@/content/street";

/** 0: dusk. 1: the board is lit. 2: the shop is lit. 3: the office upstairs too. */
export type Light = 0 | 1 | 2 | 3;

type StageProps = {
  light: Light;
  /** Turns the sign in the door from CLOSED to OPEN. */
  isOpen: boolean;
  name: string;
  kind: ShopKind;
};

const states = ["dusk", "board", "open"] as const;

type PlateProps = {
  file: string;
  isOn: boolean;
  isFirst?: boolean;
  isLamp?: boolean;
};

const Plate: React.FC<PlateProps> = ({ file, isOn, isFirst, isLamp }) => (
  <picture>
    <source
      media="(min-width: 700px) and (min-aspect-ratio: 7/5)"
      srcSet={`/street/${file}-1400.webp 1400w, /street/${file}-2100.webp 2100w`}
      sizes="max(100vw, 178svh)"
    />
    {}
    <img
      src={`/street/${file}-tall.webp`}
      alt=""
      fetchPriority={isFirst ? "high" : "low"}
      decoding={isFirst ? "sync" : "async"}
      className={cn(
        "absolute inset-0 size-full transition-opacity duration-700 ease-out",
        isLamp && isOn && "motion-safe:animate-[lamp_0.9s_linear]",
        !isOn && "opacity-0",
      )}
    />
  </picture>
);

const place = ([left, top, width, height]: Area) => ({
  left: `${left * 100}%`,
  top: `${top * 100}%`,
  width: `${width * 100}%`,
  height: `${height * 100}%`,
});

type SpotProps = {
  spot: keyof typeof street.wide;
  className?: string;
  children: React.ReactNode;
};

/** A place on the picture. It sits elsewhere in the wide picture than in the tall one. */
const Spot: React.FC<SpotProps> = ({ spot, className, children }) => (
  <>
    {(["wide", "tall"] as const).map((shape) => (
      <div
        key={shape}
        className={cn(
          "absolute",
          shape === "wide" ? "hidden wide:block" : "wide:hidden",
          className,
        )}
        style={place(street[shape][spot])}
      >
        {children}
      </div>
    ))}
  </>
);

type CropProps = { spot: "front" | "up"; file: string; isOn: boolean };

const Crop: React.FC<CropProps> = ({ spot, file, isOn }) => (
  <Spot spot={spot}>
    {/* eslint-disable-next-line @next/next/no-img-element -- a small piece laid exactly over the big picture */}
    <img
      src={`/street/${file}.webp`}
      alt=""
      loading="lazy"
      className={cn(
        "size-full transition-opacity duration-700 ease-out starting:opacity-0",
        !isOn && "opacity-0",
      )}
    />
  </Spot>
);

export const Stage: React.FC<StageProps> = ({ light, isOpen, name, kind }) => {
  // The first picture has to be quick, so the lit ones wait until the page is up.
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={cn(
        // On phones the header would hide the office upstairs, so the picture moves down when its lamp goes on.
        "transition-transform duration-1000 ease-settle wide:translate-y-0",
        light >= 3 && "translate-y-[7.5%]",
        "absolute top-[min(0px,calc((46svh-122.7vw)*0.4))] left-0 isolate aspect-[0.8148] w-full wide:top-[min(0px,calc((100svh-max(56.25vw,100svh))*0.3))] wide:right-0 wide:left-auto wide:aspect-video wide:w-[max(100vw,177.8svh)]",
      )}
    >
      <Plate file="dusk" isOn isFirst />
      {isReady && (
        <>
          <Plate file="board" isOn={light >= 1} isLamp />
          <Plate file="open" isOn={light >= 2} />
          <Crop spot="up" file="up" isOn={light >= 3} />
          {kind !== "cafe" &&
            states.map((state, index) => (
              <Crop
                key={`${kind}-${state}`}
                spot="front"
                file={`${kind}-${state}`}
                isOn={index === 0 || light >= index}
              />
            ))}
        </>
      )}
      <Spot spot="sign">
        <svg
          viewBox="0 0 512 256"
          className={cn(
            "size-full transition-transform duration-500 ease-settle",
            isOpen ? "delay-300" : "scale-x-0",
          )}
        >
          <rect width="512" height="256" fill="#efe3c2" />
          <rect
            x="24"
            y="24"
            width="464"
            height="208"
            fill="none"
            stroke="#12464f"
            strokeWidth="9"
          />
          <text
            x="256"
            y="170"
            textAnchor="middle"
            fill="#a8321a"
            className="font-sans text-[124px] font-semibold"
          >
            OPEN
          </text>
        </svg>
      </Spot>
      {/* The letters darken what's behind them, so the lamps light them like paint. */}
      <Spot spot="board" className="@container-size mix-blend-multiply">
        <div className="grid h-[86%] place-items-center">
          {/* Two lines leave room for the signature under them. */}
          <BoardName
            name={name}
            breakAt={14}
            twoLineSize={31}
            className="text-[#123f49] [text-shadow:0.012em_0.012em_0_#efe9d6,0.036em_0.036em_0_#86a9a8]"
          />
        </div>
        <Signature className="absolute right-[2.6%] bottom-[9%] text-[max(9px,13cqh)] text-[#a8321a]" />
      </Spot>
    </div>
  );
};
