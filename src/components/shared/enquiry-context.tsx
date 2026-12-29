"use client";

import { createContext, useContext, useState } from "react";

import type { EnquiryKind } from "@/content";

type Enquiry = { answers: string[]; attempt: number };

type EnquiryContextValue = Enquiry & {
  startWith: (kind: EnquiryKind) => void;
  choose: (answer: string) => void;
  goBack: () => void;
  startAgain: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

type EnquiryProviderProps = { children: React.ReactNode };

export const EnquiryProvider: React.FC<EnquiryProviderProps> = ({
  children,
}) => {
  const [enquiry, setEnquiry] = useState<Enquiry>({ answers: [], attempt: 0 });

  const value: EnquiryContextValue = {
    ...enquiry,
    startWith: (kind) =>
      setEnquiry(({ attempt }) => ({ answers: [kind], attempt: attempt + 1 })),
    choose: (answer) =>
      setEnquiry(({ answers, attempt }) => ({
        answers: [...answers, answer],
        attempt,
      })),
    goBack: () =>
      setEnquiry(({ answers, attempt }) => ({
        answers: answers.slice(0, -1),
        attempt,
      })),
    startAgain: () =>
      setEnquiry(({ attempt }) => ({ answers: [], attempt: attempt + 1 })),
  };

  return <EnquiryContext value={value}>{children}</EnquiryContext>;
};

export const useEnquiry = () => {
  const value = useContext(EnquiryContext);

  if (!value) throw new Error("useEnquiry must be used in an EnquiryProvider");

  return value;
};
