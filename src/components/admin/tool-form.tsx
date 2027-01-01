"use client";

import { useId, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { MediaPreview } from "@/components/admin/media-preview";

import { saveTool } from "@/app/admin/tools/actions";
import {
  toolKinds,
  toolSchema,
  type SavedTool,
  type ToolValues,
} from "@/schemas/tool";

type ToolFormProps = {
  tool?: SavedTool;
  onSaved: (name: string) => void;
  onCancel?: () => void;
};

type ToolField = {
  name: Exclude<keyof ToolValues, "kind">;
  label: string;
  hint?: string;
  rows?: number;
};

const emptyTool: ToolValues = {
  kind: "SITE",
  name: "",
  summary: "",
  image: "",
  url: "",
};

const fields: ToolField[] = [
  { name: "name", label: "Name" },
  {
    name: "summary",
    label: "Summary",
    hint: "One or two sentences on what it does and who it’s for.",
    rows: 4,
  },
  {
    name: "image",
    label: "Screenshot",
    hint: "An https:// address, or a file in the public folder, like /tools/md-reader.png.",
  },
  {
    name: "url",
    label: "Link",
    hint: "The site’s https:// address. For a download, link to the file itself or use a file in the public folder, like /tools/md-reader.zip.",
  },
];

export const ToolForm: React.FC<ToolFormProps> = ({
  tool,
  onSaved,
  onCancel,
}) => {
  const id = useId();

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors },
  } = useForm<ToolValues>({
    resolver: zodResolver(toolSchema),
    defaultValues: tool ?? emptyTool,
  });

  const name = useWatch({ control, name: "name" });
  const image = useWatch({ control, name: "image" });

  const [isSaving, startSaving] = useTransition();

  const handleSave = (values: ToolValues) =>
    startSaving(async () => {
      const { saved } = await saveTool(values, tool?.id).catch(() => ({
        saved: false,
      }));

      if (saved) {
        startSaving(() => onSaved(values.name));
      } else {
        setError("root", {
          message: "That didn’t save. Please try again.",
        });
      }
    });

  return (
    <form noValidate onSubmit={handleSubmit(handleSave)} className="grid gap-5">
      <fieldset>
        <legend className="font-medium">What is it?</legend>
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
          {toolKinds.map(({ value, label }) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-lg"
            >
              <input
                {...register("kind")}
                type="radio"
                value={value}
                className="size-4 accent-ink"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {fields.map(({ name, label, hint, rows }) => {
        const fieldProps = {
          ...register(name),
          id: `${id}-${name}`,
          required: true,
          "aria-invalid": Boolean(errors[name]),
          "aria-describedby": hint
            ? `${id}-${name}-hint ${id}-${name}-error`
            : `${id}-${name}-error`,
        };

        return (
          <div key={name}>
            <label htmlFor={`${id}-${name}`} className="font-medium">
              {label}
            </label>
            {rows ? (
              <textarea
                {...fieldProps}
                rows={rows}
                className={cn(fieldClass, "py-3")}
              />
            ) : (
              <input
                {...fieldProps}
                type="text"
                className={cn(fieldClass, "h-12")}
              />
            )}
            {hint && (
              <p id={`${id}-${name}-hint`} className="mt-1.5 text-ink-soft">
                {hint}
              </p>
            )}
            <p
              id={`${id}-${name}-error`}
              className="mt-1.5 text-alert empty:hidden"
            >
              {errors[name]?.message}
            </p>
          </div>
        );
      })}

      <MediaPreview
        image={image}
        alt={
          (name ?? "").trim()
            ? `Screenshot of ${(name ?? "").trim()}`
            : "Screenshot preview"
        }
      />

      <p role="alert" className="text-alert empty:hidden">
        {errors.root?.message}
      </p>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : tool ? "Save changes" : "Add tool"}
        </Button>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={isSaving}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};
