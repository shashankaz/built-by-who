import { cn } from "cn";

import { StartLink } from "@/components/shared/start-link";
import { container, heading, lead } from "@/components/ui/styles";

import type { EnquiryKind } from "@/content";

type ContactBandProps = {
  title: string;
  body: string;
  action: string;
  kind?: EnquiryKind;
};

/** The last word on a page, just above the shutter. */
export const ContactBand: React.FC<ContactBandProps> = ({
  title,
  body,
  action,
  kind,
}) => {
  return (
    <section className="border-t border-line">
      <div
        className={cn(
          container,
          "flex flex-col items-start gap-7 py-16 sm:py-20 md:flex-row md:items-center md:justify-between lg:py-28",
        )}
      >
        <div>
          <h2 className={heading}>{title}</h2>
          <p className={cn(lead, "mt-3 max-w-[48ch] text-ink-soft")}>{body}</p>
        </div>
        <StartLink kind={kind}>{action}</StartLink>
      </div>
    </section>
  );
};
