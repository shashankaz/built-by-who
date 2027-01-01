"use client";

import { useState, useTransition } from "react";
import Image from "next/image";

import { cn } from "cn";

import { Button } from "@/components/ui/button";

type SavedItemProps = {
  item: { name: string; summary: string; image?: string; url?: string };
  noun: string;
  label?: string;
  previewHref?: string;
  onDelete: () => Promise<{ deleted: boolean }>;
  renderForm: (onClose: () => void) => React.ReactNode;
};

export const SavedItem: React.FC<SavedItemProps> = ({
  item,
  noun,
  label,
  previewHref,
  onDelete,
  renderForm,
}) => {
  const [mode, setMode] = useState<"view" | "edit" | "delete">("view");
  const [deleteFailed, setDeleteFailed] = useState(false);
  const [isDeleting, startDeleting] = useTransition();

  const showDetails = () => setMode("view");

  const handleDelete = () =>
    startDeleting(async () => {
      const { deleted } = await onDelete();
      setDeleteFailed(!deleted);
    });

  if (mode === "edit") {
    return <li className="max-w-xl py-8">{renderForm(showDetails)}</li>;
  }

  return (
    <li
      className={cn(
        "grid gap-5 py-8 sm:gap-6",
        item.image && "sm:grid-cols-[minmax(0,20rem)_1fr] sm:items-start",
      )}
    >
      {item.image && (
        <div className="relative aspect-16/10 overflow-hidden rounded-[3px] border border-line bg-canvas-deep">
          <Image
            src={item.image}
            alt={`Screenshot of ${item.name}`}
            fill
            unoptimized
            className="object-cover object-top"
          />
        </div>
      )}
      <div className="min-w-0">
        <h3 className="font-display text-xl wrap-break-word">{item.name}</h3>
        {label && <p className="mt-1 font-medium">{label}</p>}
        <p className="mt-1.5 leading-relaxed wrap-break-word text-ink-soft">
          {item.summary}
        </p>
        {item.url && (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-block max-w-full truncate underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
          >
            {item.url}
          </a>
        )}

        {mode === "delete" ? (
          <div className="mt-4">
            <p className="font-medium">Delete this {noun} for good?</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Button size="small" onClick={handleDelete} disabled={isDeleting}>
                {isDeleting ? "Deleting..." : "Delete it"}
              </Button>
              <Button
                size="small"
                variant="secondary"
                onClick={showDetails}
                disabled={isDeleting}
                autoFocus
              >
                Keep it
              </Button>
            </div>
            <p role="alert" className="mt-3 text-alert empty:hidden">
              {deleteFailed &&
                !isDeleting &&
                "That didn’t delete. Please try again."}
            </p>
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap gap-3">
            {previewHref && (
              <Button
                href={previewHref}
                size="small"
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Preview
              </Button>
            )}
            <Button
              size="small"
              variant="secondary"
              onClick={() => setMode("edit")}
            >
              Edit
            </Button>
            <Button
              size="small"
              variant="secondary"
              onClick={() => setMode("delete")}
            >
              Delete
            </Button>
          </div>
        )}
      </div>
    </li>
  );
};
