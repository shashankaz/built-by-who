"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

import { toolsText } from "@/content/tools";

type ToolWindowProps = { name: string; url: string };

/** Opens a tool in a large window over the page. Nothing of the tool loads before the button is pressed. */
export const ToolWindow: React.FC<ToolWindowProps> = ({ name, url }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        aria-label={`${toolsText.here}: ${name}`}
      >
        {toolsText.here}
      </Button>
      {isOpen && (
        <dialog
          ref={dialog}
          aria-label={name}
          onClose={() => setIsOpen(false)}
          onClick={(event) => {
            if (event.target === dialog.current) dialog.current?.close();
          }}
          className="m-auto h-dvh max-h-none w-screen max-w-none bg-night text-canvas backdrop:bg-night/80 sm:h-[92dvh] sm:w-[min(94vw,80rem)] sm:rounded-[3px]"
        >
          <div className="flex size-full flex-col">
            <div className="flex items-center justify-between gap-4 py-2.5 pr-3 pl-5">
              <h2 className="font-display text-xl">{name}</h2>
              <div className="flex items-center gap-3">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden font-semibold underline decoration-canvas/40 decoration-2 underline-offset-4 hover:decoration-canvas min-[400px]:block"
                >
                  {toolsText.full}
                </a>
                <Button
                  size="small"
                  variant="secondary"
                  autoFocus
                  onClick={() => dialog.current?.close()}
                >
                  {toolsText.close}
                </Button>
              </div>
            </div>
            <div className="relative grow">
              <p className="absolute inset-0 grid place-items-center">
                {toolsText.loading} {name}
              </p>
              <iframe
                src={url}
                title={name}
                allow="camera; clipboard-write; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 size-full"
              />
            </div>
          </div>
        </dialog>
      )}
    </>
  );
};
