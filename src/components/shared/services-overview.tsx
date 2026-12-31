import { cn } from "cn";

import { Reminder } from "@/components/ui/reminder";
import { container, heading } from "@/components/ui/styles";

import { getServices } from "@/lib/services";

type ServicesOverviewProps = { children?: React.ReactNode };

export const ServicesOverview: React.FC<ServicesOverviewProps> = async ({
  children,
}) => {
  const { services, showServices } = await getServices();

  if (!showServices) {
    return null;
  }

  return (
    <section className="border-t border-line">
      <div className={cn(container, "py-14 sm:py-20 lg:py-28")}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 sm:gap-y-4">
          <div>
            <h2 className={heading}>What we offer</h2>
            <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-ink-soft sm:mt-4 sm:text-lg">
              Websites and products, plus custom n8n workflows and automations
              that take repetitive work off your hands.
            </p>
          </div>
          {children}
        </div>

        {services.length === 0 ? (
          <Reminder className="mt-8 min-h-40 sm:mt-12">
            Add a service in the admin
          </Reminder>
        ) : (
          <ul className="mt-8 grid gap-x-12 gap-y-8 sm:mt-12 sm:gap-y-10 md:grid-cols-2 lg:gap-x-20">
            {services.map((service) => (
              <li
                key={service.id}
                className="border-t border-line pt-5 wrap-anywhere sm:pt-6"
              >
                <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                  {service.name}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ink-soft sm:mt-3 sm:text-lg">
                  {service.summary}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
