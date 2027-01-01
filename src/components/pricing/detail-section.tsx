import { cn } from "cn";

import { container, heading, lead, smallHeading } from "@/components/ui/styles";

import type { Detail } from "@/content";

type DetailSectionProps = { title: string; body: string; details: Detail[] };

export const DetailSection: React.FC<DetailSectionProps> = ({
  title,
  body,
  details,
}) => {
  return (
    <section className="border-t border-line">
      <div
        className={cn(
          container,
          "grid gap-9 py-16 sm:py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-28",
        )}
      >
        <div>
          <h2 className={cn(heading, "max-w-[12ch]")}>{title}</h2>
          <p className={cn(lead, "mt-4 max-w-[36ch] text-ink-soft")}>{body}</p>
        </div>
        <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {details.map((detail) => (
            <div key={detail.title} className="border-t border-line pt-5">
              <dt className={smallHeading}>{detail.title}</dt>
              <dd className="mt-2 text-[1.0625rem] leading-relaxed text-ink-soft">
                {detail.body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
