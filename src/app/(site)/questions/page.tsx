import { cn } from "cn";

import { ContactBand } from "@/components/shared/contact-band";
import { JsonLd } from "@/components/shared/json-ld";
import { PageIntro } from "@/components/ui/page-intro";
import { container } from "@/components/ui/styles";

import { questions } from "@/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/questions",
  title: "Questions about websites and MVPs",
  description:
    "Answers on rough ideas, what an MVP is, changing your mind partway, who owns the code and what happens after launch.",
});

const QuestionsPage = () => {
  return (
    <>
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: questions.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <PageIntro title="Questions you might have">
        If yours isn&apos;t here, get in touch and ask us when we reply.
      </PageIntro>

      <dl className={cn(container, "pb-14 sm:pb-20 lg:pb-28")}>
        {questions.map((item) => (
          <div
            key={item.q}
            className="grid gap-2 border-t border-line py-6 sm:gap-3 sm:py-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16"
          >
            <dt className="font-display text-lg leading-snug font-semibold tracking-tight text-balance sm:text-xl">
              {item.q}
            </dt>
            <dd className="max-w-[60ch] text-base leading-relaxed text-ink-soft sm:text-lg">
              {item.a}
            </dd>
          </div>
        ))}
      </dl>

      <ContactBand
        title="Still wondering about something?"
        body="Tell us where to reach you, and ask us anything when we reply."
        action="Get in touch"
      />
    </>
  );
};

export default QuestionsPage;
