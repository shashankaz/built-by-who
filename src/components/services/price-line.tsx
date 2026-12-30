import { Reminder } from "@/components/ui/reminder";

import type { Path } from "@/content";
import { showReminders } from "@/site";

type PriceLineProps = Pick<Path, "price" | "timeline">;

export const PriceLine: React.FC<PriceLineProps> = ({ price, timeline }) => {
  if (!price && !timeline) {
    return showReminders ? (
      <Reminder className="mt-7">Add your price and timeline</Reminder>
    ) : null;
  }

  return (
    <p className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-1">
      {price && (
        <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
          {price}
        </span>
      )}
      {timeline && <span className="text-ink-soft">{timeline}</span>}
    </p>
  );
};
