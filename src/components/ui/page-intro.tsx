import { cn } from "cn";

import { container, lead, pageHeading } from "@/components/ui/styles";

type PageIntroProps = {
  title: string;
  children: React.ReactNode;
};

export const PageIntro: React.FC<PageIntroProps> = ({ title, children }) => {
  return (
    <div
      className={cn(
        container,
        "grid gap-6 pt-12 pb-14 sm:pt-20 sm:pb-20 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16 lg:pt-28 lg:pb-24",
      )}
    >
      <h1 className={cn(pageHeading, "max-w-[14ch]")}>{title}</h1>
      <p className={cn(lead, "max-w-[46ch] text-ink-soft lg:pb-2")}>
        {children}
      </p>
    </div>
  );
};
