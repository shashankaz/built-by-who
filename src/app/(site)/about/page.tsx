import { cn } from "cn";

import { Reminder } from "@/components/ui/reminder";
import {
  container,
  heading,
  lead,
  pageHeading,
  smallHeading,
} from "@/components/ui/styles";

import { PaintedSign } from "@/components/about/painted-sign";

import { teamText } from "@/content";
import { getContact, getCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/about",
  title: "Who we are",
  description:
    "Build by Who is a small freelance team. The people you talk to are the people who design and build your project.",
});

const AboutPage = async () => {
  const [copy, contact] = await Promise.all([getCopy(), getContact()]);

  return (
    <>
      <section
        className={cn(
          container,
          "grid items-center gap-12 pt-12 pb-20 sm:pt-20 sm:pb-28 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:pt-28 lg:pb-36",
        )}
      >
        <div>
          <h1 className={cn(pageHeading, "max-w-[9ch]")}>
            {copy["about.title"]}
          </h1>
          <p className={cn(lead, "mt-7 max-w-[42ch]")}>{copy["about.sign"]}</p>
          <p className={cn(lead, "mt-4 max-w-[42ch] text-ink-soft")}>
            {copy["about.long"]}
          </p>
        </div>
        <PaintedSign />
      </section>

      <section className="bg-petrol text-canvas">
        <div className={cn(container, "py-20 sm:py-28 lg:py-36")}>
          <h2 className={cn(heading, "max-w-[14ch]")}>
            {copy["about.promises"]}
          </h2>
          <dl className="mt-12 grid gap-x-16 gap-y-10 sm:mt-16 sm:grid-cols-2">
            {teamText.promises.map(({ title, body }) => (
              <div key={title} className="border-t border-canvas/30 pt-5">
                <dt className={smallHeading}>{title}</dt>
                <dd className="mt-2 max-w-[44ch] text-[1.0625rem] leading-relaxed text-canvas/85 sm:text-lg">
                  {body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {contact.people.length > 0 && (
        <section className={cn(container, "py-20 sm:py-28 lg:py-36")}>
          <h2 className={heading}>{copy["about.people"]}</h2>
          {contact.isMadeUp && (
            <Reminder className="mt-6">
              Made-up people. Add the real ones in the admin, under Contact. The
              live site hides this part until then.
            </Reminder>
          )}
          <ul className="mt-10 grid gap-x-16 gap-y-12 sm:grid-cols-2">
            {contact.people.map(({ name, role, line }) => (
              <li key={name} className="border-t border-line pt-5">
                <h3 className={heading}>{name}</h3>
                <p className="mt-2 text-lg font-semibold">{role}</p>
                <p className="mt-1.5 text-lg text-ink-soft">{line}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
};

export default AboutPage;
