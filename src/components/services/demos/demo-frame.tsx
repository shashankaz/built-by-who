import { smallHeading } from "@/components/ui/styles";

import { demoTag } from "@/content/demos";

type DemoFrameProps = { title: string; children: React.ReactNode };

/** The evening again: every small example sits on the same dark board. */
export const DemoFrame: React.FC<DemoFrameProps> = ({ title, children }) => {
  return (
    <div className="flex min-h-[29rem] flex-col rounded-[3px] bg-petrol p-6 text-canvas sm:p-9">
      <p className="text-[0.9375rem] font-semibold text-tungsten">{demoTag}</p>
      <h3 className={`${smallHeading} mt-1.5`}>{title}</h3>
      <div className="mt-6 flex grow flex-col">{children}</div>
    </div>
  );
};
