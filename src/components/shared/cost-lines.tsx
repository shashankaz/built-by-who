import { smallHeading } from "@/components/ui/styles";

import { costs } from "@/content";

type CostLinesProps = { isLong?: boolean };

/** Who gets paid for what. */
export const CostLines: React.FC<CostLinesProps> = ({ isLong }) => {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {costs.map((cost) => (
        <div
          key={cost.title}
          className="grid gap-x-10 gap-y-1.5 py-6 sm:grid-cols-[1fr_auto] sm:py-7"
        >
          <dt className={`${smallHeading} sm:col-start-1 sm:row-start-1`}>
            {cost.title}
          </dt>
          <dd className="font-semibold sm:col-start-2 sm:row-start-1 sm:self-center sm:text-right">
            {cost.paidTo}
          </dd>
          <dd className="max-w-[58ch] text-[1.0625rem] leading-relaxed text-ink-soft sm:col-span-2 sm:text-lg">
            {isLong ? cost.long : cost.short}
          </dd>
        </div>
      ))}
    </dl>
  );
};
