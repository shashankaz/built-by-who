"use client";

import { useId, useState, useTransition } from "react";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { saveConceptLink } from "@/app/admin/work/actions";

type ConceptLinkFormProps = {
  slug: string;
  url: string;
};

export const ConceptLinkForm: React.FC<ConceptLinkFormProps> = ({
  slug,
  url,
}) => {
  const id = useId();
  const [value, setValue] = useState(url);
  const [message, setMessage] = useState("");
  const [isSaving, startSaving] = useTransition();

  const handleSave = () =>
    startSaving(async () => {
      const { saved } = await saveConceptLink(slug, value).catch(() => ({
        saved: false,
      }));
      setMessage(saved ? "Saved." : "That didn’t save. Please try again.");
    });

  return (
    <form
      className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end"
      onSubmit={(event) => {
        event.preventDefault();
        handleSave();
      }}
    >
      <div>
        <label htmlFor={id} className="font-medium">
          Live address
        </label>
        <input
          id={id}
          type="text"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setMessage("");
          }}
          className={cn(fieldClass, "h-12")}
        />
      </div>
      <Button type="submit" disabled={isSaving}>
        {isSaving ? "Saving..." : "Save"}
      </Button>
      <p role="status" className="text-ink-soft empty:hidden sm:col-span-2">
        {message}
      </p>
    </form>
  );
};
