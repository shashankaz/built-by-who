import { cn } from "cn";

import { container, pageHeading } from "@/components/ui/styles";

type PageIntroProps = {
  title: string;
  children: React.ReactNode;
};

export const PageIntro: React.FC<PageIntroProps> = ({ title, children }) => {
  return (
    <div
      className={cn(
        container,
        "pt-8 pb-10 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-24",
      )}
    >
      <h1 className={cn(pageHeading, "max-w-4xl")}>{title}</h1>
      <p className="mt-4 max-w-[54ch] text-[1.0625rem] leading-relaxed text-ink-soft sm:mt-6 sm:text-xl">
        {children}
      </p>
    </div>
  );
};
