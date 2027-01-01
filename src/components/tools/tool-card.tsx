import Image from "next/image";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { smallHeading } from "@/components/ui/styles";

import { ToolWindow } from "@/components/tools/tool-window";

import { toolsText } from "@/content/tools";

type ToolCardProps = {
  name: string;
  summary: string;
  image: string;
  url: string;
  isDownload?: boolean;
  opensHere?: boolean;
  /** Takes the whole row, with the picture beside the text. */
  isLarge?: boolean;
};

export const ToolCard: React.FC<ToolCardProps> = ({
  name,
  summary,
  image,
  url,
  isDownload,
  opensHere,
  isLarge,
}) => {
  const action = isDownload ? toolsText.download : toolsText.full;

  return (
    <li
      className={cn(
        "wrap-anywhere",
        isLarge
          ? "md:col-span-2 md:grid md:max-w-4xl md:grid-cols-[minmax(0,32rem)_minmax(0,24rem)] md:items-center md:gap-10 lg:gap-12"
          : "flex flex-col",
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-[3px] bg-night">
        <Image
          src={image}
          alt={`Picture of ${name}`}
          fill
          unoptimized
          loading={isLarge ? "eager" : "lazy"}
          className="object-cover"
        />
      </div>
      <div
        className={cn(
          "mt-5 flex grow flex-col items-start",
          isLarge ? "md:mt-0" : "md:mt-6",
        )}
      >
        <h2 className={smallHeading}>{name}</h2>
        <p className="mt-2 mb-6 max-w-[44ch] grow text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
          {summary}
        </p>
        <div className="flex flex-wrap gap-3">
          {opensHere && <ToolWindow name={name} url={url} />}
          <Button
            href={url}
            prefetch={false}
            variant={isLarge && !opensHere ? "primary" : "secondary"}
            aria-label={`${action}: ${name}`}
            {...(isDownload
              ? { download: true }
              : { target: "_blank", rel: "noopener noreferrer" })}
          >
            {action}
          </Button>
        </div>
      </div>
    </li>
  );
};
