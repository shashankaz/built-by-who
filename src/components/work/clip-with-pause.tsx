"use client";

import { useState } from "react";

import { Clip, usePrefersStill } from "@/components/work/clip";

type ClipWithPauseProps = {
  name: string;
  slug?: string;
  src?: string;
  poster?: string;
};

export const ClipWithPause: React.FC<ClipWithPauseProps> = (props) => {
  const [isPaused, setIsPaused] = useState(false);
  const isStill = usePrefersStill();

  return (
    <div className="relative aspect-[1.6] overflow-hidden rounded-[3px] shadow-lift">
      <Clip {...props} isPaused={isPaused} />
      {!isStill && (
        <button
          type="button"
          onClick={() => setIsPaused(!isPaused)}
          className="absolute right-3 bottom-3 h-10 cursor-pointer rounded-[3px] bg-night/85 px-4 font-semibold text-canvas hover:bg-night"
        >
          {isPaused ? "Play" : "Pause"}
        </button>
      )}
    </div>
  );
};
