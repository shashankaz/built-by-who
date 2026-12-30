import { cn } from "cn";

import { ContactBand } from "@/components/shared/contact-band";
import { PageIntro } from "@/components/ui/page-intro";
import { container } from "@/components/ui/styles";

import { steps } from "@/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/process",
  title: "How we build your website or MVP",
  description:
    "The four steps from your first message to launch: what we do at each one, and what we need from you along the way.",
});

const ProcessPage = () => {
  return (
    <>
      <PageIntro title="How it goes">
        Four steps from your first message to launch, with your part in each
        one.
      </PageIntro>

      <ol className={cn(container, "pb-14 sm:pb-20 lg:pb-28")}>
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[2.5rem_1fr] gap-y-5 border-t border-line py-8 sm:grid-cols-[3rem_1fr] sm:gap-y-6 sm:py-10 lg:grid-cols-[5rem_1.2fr_1fr] lg:gap-x-10 lg:py-14"
          >
            <span className="font-display text-3xl leading-none font-semibold text-accent sm:text-4xl">
              {index + 1}
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                {step.title}
              </h2>
              <p className="mt-2 max-w-[50ch] text-base leading-relaxed text-ink-soft sm:mt-3 sm:text-lg">
                {step.body}
              </p>
            </div>
            <div className="col-start-2 lg:col-start-3">
              <h3 className="text-base font-semibold sm:text-lg">Your part</h3>
              <p className="mt-1 max-w-[46ch] text-base leading-relaxed text-ink-soft sm:mt-2 sm:text-lg">
                {step.yourPart}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <ContactBand title="Ready for step one?" />
    </>
  );
};

export default ProcessPage;
