import { cn } from "cn";

import { StartLink } from "@/components/shared/start-link";
import { container } from "@/components/ui/styles";

import { packagePrice, type Package } from "@/content";

type PackageListProps = { packages: Package[] };

export const PackageList: React.FC<PackageListProps> = ({ packages }) => {
  return (
    <section aria-label="Packages" className="border-t border-line">
      <ul
        className={cn(
          container,
          "divide-y divide-line lg:grid lg:grid-cols-3 lg:grid-rows-[repeat(3,auto)_1fr_auto] lg:divide-x lg:divide-y-0 lg:py-24",
        )}
      >
        {packages.map((item) => (
          <li
            key={item.name}
            className="py-12 sm:py-16 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-0 lg:px-8 lg:py-0 lg:first:pl-0 lg:last:pr-0"
          >
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              {item.name}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-soft sm:mt-3 sm:text-lg">
              {item.audience}
            </p>
            <p className="mt-5 font-display text-xl font-semibold tracking-tight text-accent-deep sm:mt-6">
              {packagePrice}
            </p>
            <ul className="mt-5 divide-y divide-line border-y border-line sm:mt-6 lg:self-start">
              {item.includes.map((feature) => (
                <li key={feature} className="py-3 text-base sm:py-3.5">
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-6 sm:mt-8">
              <StartLink kind={item.kind}>{item.action}</StartLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
