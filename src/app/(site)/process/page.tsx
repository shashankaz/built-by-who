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

      <ol className={cn(container, "pb-20 lg:pb-28")}>
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[3rem_1fr] gap-y-6 border-t border-line py-10 lg:grid-cols-[5rem_1.2fr_1fr] lg:gap-x-10 lg:py-14"
          >
            <span className="font-display text-4xl leading-none font-semibold text-accent">
              {index + 1}
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                {step.title}
              </h2>
              <p className="mt-3 max-w-[50ch] text-lg leading-relaxed text-ink-soft">
                {step.body}
              </p>
            </div>
            <div className="col-start-2 lg:col-start-3">
              <h3 className="text-lg font-semibold">Your part</h3>
              <p className="mt-2 max-w-[46ch] text-lg leading-relaxed text-ink-soft">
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
