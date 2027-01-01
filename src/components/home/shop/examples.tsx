import { cn } from "cn";

import { beats, type shopKinds } from "@/content/shop";

type Example = (typeof shopKinds)[keyof typeof shopKinds];

type ExampleProps = { example: Example; name: string };

/** A phone showing a small site in the visitor's name. */
export const PhoneSite: React.FC<ExampleProps> = ({ example, name }) => {
  const { headline, items, button } = example.site;

  return (
    <figure
      aria-label={`Example: a small website for ${name}`}
      className="w-60 rounded-[1.75rem] bg-[#0b1516] p-2 shadow-[0_24px_60px_rgb(0_0_0/0.45)] ring-1 ring-white/15 sm:w-64"
    >
      <div className="overflow-hidden rounded-[1.3rem] bg-canvas text-ink">
        <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
          <span className="truncate font-display text-base">{name}</span>
          <span aria-hidden="true" className="grid gap-1">
            <i className="block h-0.5 w-4 bg-ink" />
            <i className="block h-0.5 w-4 bg-ink" />
          </span>
        </div>
        <div className="px-4 pt-5 pb-4">
          <p className="font-display text-[1.65rem] leading-[1.05]">
            {headline}
          </p>
          <p className="mt-4 rounded-[3px] bg-petrol py-2.5 text-center text-[0.9375rem] font-semibold text-canvas">
            {button}
          </p>
          <ul className="mt-4 divide-y divide-line border-t border-line text-[0.9375rem]">
            {items.map((item) => (
              <li key={item} className="flex justify-between py-2">
                {item}
                <span aria-hidden="true">→</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
};

/** What the owner's phone shows at night. */
export const NightNotice: React.FC<ExampleProps> = ({ example, name }) => {
  return (
    <figure
      aria-label="Example: a message on the owner’s phone"
      className="w-full max-w-sm rounded-2xl bg-canvas p-4 text-ink shadow-[0_24px_60px_rgb(0_0_0/0.45)]"
    >
      <p className="flex justify-between gap-4 text-[0.9375rem] text-ink-soft">
        <span className="truncate">{name}</span>
        <span className="shrink-0">11:40 pm</span>
      </p>
      <p className="mt-1.5 text-lg leading-snug font-semibold">
        {example.night.from}
      </p>
      <p className="text-lg leading-snug">{example.night.notice}</p>
    </figure>
  );
};

/** A short written call. The lines arrive one after another when `isOn`. */
export const Call: React.FC<ExampleProps & { isOn: boolean }> = ({
  example,
  name,
  isOn,
}) => {
  const { tag, hello, caller, agent } = beats.call;
  const { asks, answers, result } = example.call;
  const lines = [
    { who: agent, text: hello(name) },
    { who: caller, text: asks },
    { who: agent, text: answers },
  ];

  return (
    <figure className="w-full max-w-md">
      <figcaption className="text-[0.9375rem] font-semibold text-tungsten">
        {tag}
      </figcaption>
      <dl className="mt-3 grid gap-2.5">
        {lines.map(({ who, text }, index) => (
          <div
            key={index}
            style={{ transitionDelay: isOn ? `${350 + index * 700}ms` : "0ms" }}
            className={cn(
              "max-w-[88%] rounded-xl px-4 py-2.5 transition-[opacity,translate] duration-500 ease-settle",
              who === agent
                ? "rounded-bl-none bg-canvas text-ink"
                : "justify-self-end rounded-br-none bg-petrol text-canvas ring-1 ring-canvas/25",
              !isOn &&
                "motion-safe:translate-y-3 motion-safe:opacity-0 noscript:translate-y-0! noscript:opacity-100!",
            )}
          >
            <dt className="sr-only">{who}</dt>
            <dd className="leading-snug">{text}</dd>
          </div>
        ))}
      </dl>
      <p
        style={{ transitionDelay: isOn ? "2500ms" : "0ms" }}
        className={cn(
          "mt-4 font-semibold transition-opacity duration-500",
          !isOn && "motion-safe:opacity-0 noscript:opacity-100!",
        )}
      >
        {result}
      </p>
    </figure>
  );
};

/** One job sets off three others, along a line that lights up. */
export const PaperTrail: React.FC<ExampleProps & { isOn: boolean }> = ({
  example,
  isOn,
}) => {
  const { one, becomes } = example.back;
  const jobs = [`New ${one}`, ...becomes];

  return (
    <figure
      aria-label={`Example: what one ${one} sets off`}
      className="relative w-full max-w-sm"
    >
      <span
        aria-hidden="true"
        className="absolute top-5 bottom-5 left-[0.6875rem] w-0.5 bg-canvas/25"
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-5 bottom-5 left-[0.6875rem] w-0.5 origin-top bg-tungsten transition-transform duration-[2200ms] ease-linear",
          !isOn && "motion-safe:scale-y-0 noscript:scale-y-100!",
        )}
      />
      <ol className="grid gap-3">
        {jobs.map((job, index) => (
          <li
            key={index}
            style={{ transitionDelay: isOn ? `${index * 720}ms` : "0ms" }}
            className={cn(
              "relative flex min-h-10 items-center gap-4 pl-10 text-lg font-semibold transition-opacity duration-400",
              !isOn &&
                index > 0 &&
                "motion-safe:opacity-35 noscript:opacity-100!",
            )}
          >
            <span
              aria-hidden="true"
              style={{ transitionDelay: isOn ? `${index * 720}ms` : "0ms" }}
              className={cn(
                "absolute left-0 grid size-6 place-items-center rounded-full bg-tungsten text-ink transition-colors duration-300",
                !isOn &&
                  index > 0 &&
                  "motion-safe:bg-[#33565a] noscript:bg-tungsten!",
              )}
            >
              <svg viewBox="0 0 12 12" className="size-3">
                <path
                  d="M2 6.500 5 9.300 10 3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </span>
            {job}
          </li>
        ))}
      </ol>
    </figure>
  );
};
