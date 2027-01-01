"use client";

import { useState } from "react";
import Image from "next/image";

const isMedia = (value: string) => /^(\/|https:\/\/)[^\s/\\]/i.test(value);

type MediaPreviewProps = {
  image?: string;
  video?: string;
  alt: string;
};

export const MediaPreview: React.FC<MediaPreviewProps> = ({
  image = "",
  video = "",
  alt,
}) => {
  const picture = image.trim();
  const clip = video.trim();
  const [failed, setFailed] = useState("");

  if (!isMedia(picture) && !isMedia(clip)) return null;

  return (
    <div>
      <p className="font-medium">Preview</p>
      <div className="relative mt-2 aspect-16/10 overflow-hidden rounded-[3px] border border-line bg-canvas-deep">
        {isMedia(clip) ? (
          <video
            key={clip}
            src={clip}
            controls
            playsInline
            poster={isMedia(picture) ? picture : undefined}
            className="size-full bg-night object-cover"
          />
        ) : (
          <Image
            key={picture}
            src={picture}
            alt={alt}
            fill
            unoptimized
            onError={() => setFailed(picture)}
            className="object-cover object-top"
          />
        )}
      </div>
      <p className="mt-1.5 text-ink-soft empty:hidden">
        {failed === picture && !isMedia(clip) && "That picture didn’t load."}
      </p>
    </div>
  );
};
