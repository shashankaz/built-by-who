import { cn } from "cn";

import { JsonLd } from "@/components/shared/json-ld";
import { PageIntro } from "@/components/ui/page-intro";
import { container, smallHeading } from "@/components/ui/styles";

import { getCopy, getFaqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/questions",
  title: "Questions people ask us",
  description:
    "Answers on cost, hosting, automation, calling agents, changing your mind partway, who owns the code and what happens after launch.",
});

const QuestionsPage = async () => {
  const [copy, questions] = await Promise.all([getCopy(), getFaqs()]);

  return (
    <>
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: questions.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }}
      />
      <PageIntro title={copy["questions.title"]}>
        {copy["questions.body"]}
      </PageIntro>

      <dl className={cn(container, "pb-20 sm:pb-28 lg:pb-36")}>
        {questions.map((item) => (
          <div
            key={item.question}
            className="grid gap-2.5 border-t border-line py-8 sm:py-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20"
          >
            <dt className={cn(smallHeading, "text-balance")}>
              {item.question}
            </dt>
            <dd className="max-w-[58ch] text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
};

export default QuestionsPage;
