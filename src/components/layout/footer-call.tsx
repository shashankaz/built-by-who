"use client";

import { usePathname } from "next/navigation";

import { cn } from "cn";

import { StartLink } from "@/components/shared/start-link";
import { lead } from "@/components/ui/styles";

type FooterCallProps = {
  hasDetails: boolean;
  /** The email address and phone number. */
  children: React.ReactNode;
};

/** What the shutter says. The contact page already asks, so there it says goodbye instead. */
export const FooterCall: React.FC<FooterCallProps> = ({
  hasDetails,
  children,
}) => {
  const isContact = usePathname() === "/contact";

  const line = isContact
    ? hasDetails
      ? "Would you rather write or call? Here’s where to find us."
      : "We’ll reply to the address you leave in the form."
    : hasDetails
      ? "A few taps on the contact page, or write to us directly."
      : "A few taps on the contact page. There’s no message to write.";

  return (
    <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-20">
      <p className="max-w-[11ch] font-display text-[3.25rem] leading-[0.95] tracking-[-0.015em] text-balance sm:text-8xl lg:text-[8.5rem]">
        {isContact ? "See you on opening day" : "Tell us what you’re opening"}
      </p>
      <div className="relative z-10 lg:pb-3">
        <p className={cn(lead, "max-w-[36ch]")}>{line}</p>
        {!isContact && (
          <div className="mt-7">
            <StartLink>Start a project</StartLink>
          </div>
        )}
        {children}
      </div>
    </div>
  );
};
