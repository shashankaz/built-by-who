import { cn } from "cn";

import { container, heading } from "@/components/ui/styles";

import type { PricingDetail } from "@/content";

type DetailSectionProps = {
  title: string;
  intro: string;
  details: PricingDetail[];
};

export const DetailSection: React.FC<DetailSectionProps> = ({
  title,
  intro,
  details,
}) => {
  return (
    <section className="border-t border-line">
      <div
        className={cn(
          container,
          "grid gap-8 py-12 sm:gap-10 sm:py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-24",
        )}
      >
        <div>
          <h2 className={heading}>{title}</h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft sm:mt-4 sm:text-lg">
            {intro}
          </p>
        </div>
        <dl className="divide-y divide-line border-y border-line">
          {details.map((detail) => (
            <div key={detail.title} className="py-5 sm:py-6">
              <dt className="font-display text-lg font-semibold tracking-tight sm:text-xl">
                {detail.title}
              </dt>
              <dd className="mt-1.5 text-base leading-relaxed text-ink-soft sm:text-lg">
                {detail.body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
