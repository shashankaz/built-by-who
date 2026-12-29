"use client";

import { useEnquiry } from "@/components/shared/enquiry-context";
import { Button } from "@/components/ui/button";

import type { EnquiryKind } from "@/content";

type StartLinkProps = {
  kind?: EnquiryKind;
  size?: React.ComponentProps<typeof Button>["size"];
  children: React.ReactNode;
};

export const StartLink: React.FC<StartLinkProps> = ({
  kind,
  size,
  children,
}) => {
  const { startWith } = useEnquiry();

  return (
    <Button
      href="/contact"
      size={size}
      onClick={() => {
        if (kind) startWith(kind);
      }}
    >
      {children}
    </Button>
  );
};
