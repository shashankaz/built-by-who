import { cn } from "cn";

import { container, heading, smallHeading } from "@/components/ui/styles";

import { getCopy } from "@/lib/content";
import { getServices } from "@/lib/services";

/** Services added in the admin, below the five that are always there. */
export const ServicesOverview = async () => {
  const [copy, services] = await Promise.all([getCopy(), getServices()]);

  if (services.length === 0) return null;

  return (
    <section className="border-t border-line">
      <div className={cn(container, "py-16 sm:py-20 lg:py-28")}>
        <h2 className={heading}>{copy["services.also"]}</h2>
        <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:gap-x-20">
          {services.map((service) => (
            <li
              key={service.id}
              className="border-t border-line pt-5 wrap-anywhere"
            >
              <h3 className={smallHeading}>{service.name}</h3>
              <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
                {service.summary}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
