import { cn } from "cn";

import { StartLink } from "@/components/shared/start-link";
import { container, heading } from "@/components/ui/styles";

import type { EnquiryKind } from "@/content";

type ContactBandProps = {
  title?: React.ReactNode;
  body?: string;
  action?: string;
  kind?: EnquiryKind;
};

export const ContactBand: React.FC<ContactBandProps> = ({
  title = "Tell us what you have in mind",
  body = "Tap through a few quick questions. We'll reply with what we'd suggest.",
  action = "Start a project",
  kind,
}) => {
  return (
    <section className="bg-band">
      <div
        className={cn(
          container,
          "flex flex-col items-start gap-6 py-12 sm:gap-8 sm:py-16 md:flex-row md:items-center md:justify-between lg:py-24",
        )}
      >
        <div>
          <h2 className={heading}>{title}</h2>
          <p className="mt-3 max-w-[52ch] text-base leading-relaxed sm:mt-4 sm:text-lg">
            {body}
          </p>
        </div>
        <StartLink kind={kind}>{action}</StartLink>
      </div>
    </section>
  );
};
