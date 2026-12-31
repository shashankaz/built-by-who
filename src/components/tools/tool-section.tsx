import Image from "next/image";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { container, heading } from "@/components/ui/styles";

import type { Tool } from "@/lib/tools";

type ToolSectionProps = { title: string; tools: Tool[] };

export const ToolSection: React.FC<ToolSectionProps> = ({ title, tools }) => {
  return (
    <section className="border-t border-line">
      <div className={cn(container, "py-12 sm:py-16 lg:py-24")}>
        <h2 className={heading}>{title}</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-12 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const isDownload = tool.kind === "DOWNLOAD";
            const action = isDownload ? "Download" : "Open site";

            return (
              <li
                key={tool.id}
                className="flex flex-col items-start wrap-anywhere"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl border border-line bg-canvas-deep">
                  <Image
                    src={tool.image}
                    alt={`Screenshot of ${tool.name}`}
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight sm:mt-5 sm:text-xl">
                  {tool.name}
                </h3>
                <p className="mt-1.5 mb-5 grow text-[0.9375rem] leading-relaxed text-ink-soft sm:mt-2 sm:text-base">
                  {tool.summary}
                </p>
                <Button
                  href={tool.url}
                  prefetch={false}
                  variant="secondary"
                  aria-label={`${action}: ${tool.name}`}
                  {...(isDownload
                    ? { download: true }
                    : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {action}
                </Button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
