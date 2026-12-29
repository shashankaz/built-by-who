import { cn } from "cn";

import { container, pageHeading } from "@/components/ui/styles";

type PageIntroProps = {
  title: string;
  children: React.ReactNode;
};

export const PageIntro: React.FC<PageIntroProps> = ({ title, children }) => {
  return (
    <div className={cn(container, "pt-12 pb-16 lg:pt-20 lg:pb-24")}>
      <h1 className={cn(pageHeading, "max-w-4xl")}>{title}</h1>
      <p className="mt-6 max-w-[54ch] text-xl leading-relaxed text-ink-soft">
        {children}
      </p>
    </div>
  );
};
