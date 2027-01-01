import { cn } from "cn";

import { Signature } from "@/components/ui/signature";
import { container, heading, lead } from "@/components/ui/styles";

import { quote } from "@/content";

/** A quote with the amounts left out: the visitor sees its shape, not a price. */
export const SampleQuote = () => {
  return (
    <section className="bg-petrol text-canvas">
      <div
        className={cn(
          container,
          "grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-24 lg:py-32",
        )}
      >
        <div>
          <h2 className={cn(heading, "max-w-[12ch]")}>{quote.title}</h2>
          <p className={cn(lead, "mt-4 max-w-[40ch] text-canvas/85")}>
            {quote.body}
          </p>
        </div>
        <figure
          aria-label="A sample quote without amounts"
          className="bg-[#f6f3e8] p-6 text-ink shadow-[0_30px_70px_rgb(0_0_0/0.35)] sm:p-10 lg:rotate-[0.6deg]"
        >
          <div className="flex items-start justify-between gap-6 border-b-2 border-ink pb-5">
            <div>
              <Signature className="text-2xl" />
              <p className="mt-2 text-ink-soft">{quote.for}</p>
            </div>
            <p className="border-2 border-ink px-3 py-1 font-semibold">
              {quote.tag}
            </p>
          </div>
          <ul className="divide-y divide-ink/15">
            {quote.lines.map((line) => (
              <li
                key={line}
                className="flex flex-wrap justify-between gap-x-6 py-3.5 text-[1.0625rem]"
              >
                <span>{line}</span>
                <span className="text-ink-soft">{quote.amount}</span>
              </li>
            ))}
          </ul>
          <p className="flex flex-wrap justify-between gap-x-6 border-t-2 border-ink pt-4 text-lg font-semibold">
            <span>{quote.total}</span>
            <span>{quote.amount}</span>
          </p>
          <p className="mt-6 text-ink-soft">{quote.note}</p>
        </figure>
      </div>
    </section>
  );
};
