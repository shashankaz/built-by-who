import Image from "next/image";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { heading, smallHeading } from "@/components/ui/styles";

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
          ? "md:col-span-2 md:grid md:grid-cols-[1.6fr_1fr] md:items-center md:gap-12 lg:gap-20"
          : "flex flex-col",
      )}
    >
      <div className="relative aspect-[1.5] w-full overflow-hidden rounded-[3px] bg-night">
        <Image
          src={image}
          alt={`Picture of ${name}`}
          fill
          unoptimized
          loading={isLarge ? "eager" : "lazy"}
          className="object-cover"
        />
      </div>
      <div className="mt-5 flex grow flex-col items-start md:mt-6">
        <h2 className={isLarge ? heading : smallHeading}>{name}</h2>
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
