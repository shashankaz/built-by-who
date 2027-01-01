"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

import { cn } from "cn";

type ClipProps = {
  slug?: string;
  name: string;
  src?: string;
  poster?: string;
  isPaused?: boolean;
  /** A lighter recording, for small windows. */
  isSmall?: boolean;
  className?: string;
};

const query = "(prefers-reduced-motion: reduce)";

const watchMotion = (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);

  return () => media.removeEventListener("change", onChange);
};

export const usePrefersStill = () =>
  useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(query).matches,
    () => true,
  );

/** A silent recording of one of our sites. It loads and plays only while it's on screen. */
export const Clip: React.FC<ClipProps> = ({
  slug,
  name,
  src,
  poster,
  isPaused = false,
  isSmall = false,
  className,
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  const isStill = usePrefersStill() || isPaused;
  const videoSrc =
    src ?? (slug ? `/work/${slug}/clip${isSmall ? "-small" : ""}.mp4` : "");
  const posterSrc = poster ?? (slug ? `/work/${slug}/poster.webp` : undefined);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (isStill) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        // Browsers may refuse, for example to save battery. The still picture stays then.
        if (isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);

    return () => observer.disconnect();
  }, [isStill]);

  if (!videoSrc) return null;

  return (
    <video
      ref={ref}
      src={videoSrc}
      poster={posterSrc}
      aria-label={`The ${name} site, moving as someone scrolls through it`}
      muted
      loop
      playsInline
      preload="none"
      width={1280}
      height={800}
      className={cn("size-full object-cover", className)}
    />
  );
};
