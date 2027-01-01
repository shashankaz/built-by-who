import { cn } from "cn";

import { PageIntro } from "@/components/ui/page-intro";
import { container, heading, lead } from "@/components/ui/styles";

import { steps } from "@/content";
import { getCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/process",
  title: "How it goes, from first message to launch",
  description:
    "The four steps from your first message to launch: what we do at each one, and what we need from you along the way.",
});

const ProcessPage = async () => {
  const copy = await getCopy();

  return (
    <>
      <PageIntro title={copy["process.title"]}>
        {copy["process.body"]}
      </PageIntro>

      <ol className={cn(container, "pb-20 sm:pb-28 lg:pb-36")}>
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[2.75rem_1fr] gap-y-6 border-t border-line py-10 sm:grid-cols-[5rem_1fr] sm:py-14 lg:grid-cols-[8rem_1.3fr_1fr] lg:gap-x-12 lg:py-20"
          >
            <span className="font-display text-4xl leading-none text-petrol sm:text-6xl">
              {index + 1}
            </span>
            <div>
              <h2 className={heading}>{step.title}</h2>
              <p className={cn(lead, "mt-3 max-w-[44ch] text-ink-soft")}>
                {step.body}
              </p>
            </div>
            <div className="col-start-2 lg:col-start-3 lg:pt-3">
              <h3 className="text-lg font-semibold">{copy["process.yours"]}</h3>
              <p className="mt-1.5 max-w-[42ch] text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
                {step.yourPart}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
};

export default ProcessPage;
