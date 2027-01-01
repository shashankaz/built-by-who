import { cn } from "cn";

import { PageIntro } from "@/components/ui/page-intro";
import { container, smallHeading } from "@/components/ui/styles";

import { privacy } from "@/content/privacy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "What we keep, and why",
  description:
    "What the Build by Who site stores: your enquiry, and nothing about your visit.",
});

const PrivacyPage = () => {
  return (
    <>
      <PageIntro title={privacy.title}>{privacy.body}</PageIntro>
      <dl className={cn(container, "pb-20 sm:pb-28 lg:pb-36")}>
        {privacy.parts.map(({ title, body }) => (
          <div
            key={title}
            className="grid gap-2.5 border-t border-line py-8 sm:py-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20"
          >
            <dt className={smallHeading}>{title}</dt>
            <dd className="max-w-[58ch] text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
              {body}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
};

export default PrivacyPage;
