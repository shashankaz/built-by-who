"use client";

import { Signature } from "@/components/ui/signature";

import { BoardName } from "@/components/home/shop/board-name";

import { emptyBoard } from "@/content/shop";
import { useBoard } from "@/lib/board";

/** The visitor's name large, ours small in the corner: the whole idea in one picture. */
export const PaintedSign = () => {
  const { name } = useBoard();

  return (
    <div
      aria-hidden="true"
      className="@container-size relative aspect-[1.45] rounded-[2px] border-[10px] border-petrol bg-[radial-gradient(ellipse_70%_60%_at_50%_-8%,#fffaf0,transparent),linear-gradient(#ece6d2,#dcd4bb)] shadow-lift sm:border-[14px]"
    >
      <span className="absolute inset-[4cqh] border border-petrol/60" />
      <div className="grid h-full place-items-center">
        <BoardName
          name={name.trim() || emptyBoard}
          breakAt={4}
          className="text-petrol [text-shadow:0.012em_0.012em_0_#e6dfca,0.036em_0.036em_0_#86a9a8]"
        />
      </div>
      <Signature className="absolute right-[7cqw] bottom-[8cqh] text-[max(14px,5cqw)] text-[#a8321a]" />
    </div>
  );
};
