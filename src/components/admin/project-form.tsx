"use client";

import { useId, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";

import { saveProject } from "@/app/admin/work/actions";
import {
  projectSchema,
  type ProjectValues,
  type SavedProject,
} from "@/schemas/project";

type ProjectFormProps = {
  project?: SavedProject;
  onSaved: (name: string) => void;
  onCancel?: () => void;
};

const emptyProject: ProjectValues = {
  name: "",
  summary: "",
  image: "",
  url: "",
};

const fieldClass =
  "mt-2 w-full rounded-lg border border-ink-soft bg-field px-4 text-lg aria-invalid:border-alert";

export const ProjectForm: React.FC<ProjectFormProps> = ({
  project,
  onSaved,
  onCancel,
}) => {
  const id = useId();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ProjectValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: project ?? emptyProject,
  });

  const [isSaving, startSaving] = useTransition();

  const handleSave = (values: ProjectValues) =>
    startSaving(async () => {
      const { saved } = await saveProject(values, project?.id).catch(() => ({
        saved: false,
      }));

      if (saved) {
        startSaving(() => onSaved(values.name));
      } else {
        setError("root", {
          message:
            "That didn't save. Check your connection and the database, then try again.",
        });
      }
    });

  return (
    <form noValidate onSubmit={handleSubmit(handleSave)} className="grid gap-5">
      <div>
        <label htmlFor={`${id}-name`} className="font-medium">
          Name
        </label>
        <input
          {...register("name")}
          id={`${id}-name`}
          type="text"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={`${id}-name-error`}
          className={cn(fieldClass, "h-12")}
        />
        <p id={`${id}-name-error`} className="mt-1.5 text-alert empty:hidden">
          {errors.name?.message}
        </p>
      </div>

      <div>
        <label htmlFor={`${id}-summary`} className="font-medium">
          Summary
        </label>
        <textarea
          {...register("summary")}
          id={`${id}-summary`}
          rows={4}
          required
          aria-invalid={Boolean(errors.summary)}
          aria-describedby={`${id}-summary-hint ${id}-summary-error`}
          className={cn(fieldClass, "py-3")}
        />
        <p id={`${id}-summary-hint`} className="mt-1.5 text-ink-soft">
          One or two sentences on what it is and who it&apos;s for.
        </p>
        <p
          id={`${id}-summary-error`}
          className="mt-1.5 text-alert empty:hidden"
        >
          {errors.summary?.message}
        </p>
      </div>

      <div>
        <label htmlFor={`${id}-image`} className="font-medium">
          Screenshot
        </label>
        <input
          {...register("image")}
          id={`${id}-image`}
          type="text"
          required
          aria-invalid={Boolean(errors.image)}
          aria-describedby={`${id}-image-hint ${id}-image-error`}
          className={cn(fieldClass, "h-12")}
        />
        <p id={`${id}-image-hint`} className="mt-1.5 text-ink-soft">
          An https:// address, or a file in the public folder, like
          /work/cafe.png.
        </p>
        <p id={`${id}-image-error`} className="mt-1.5 text-alert empty:hidden">
          {errors.image?.message}
        </p>
      </div>

      <div>
        <label htmlFor={`${id}-url`} className="font-medium">
          Link (optional)
        </label>
        <input
          {...register("url")}
          id={`${id}-url`}
          type="text"
          aria-invalid={Boolean(errors.url)}
          aria-describedby={`${id}-url-error`}
          className={cn(fieldClass, "h-12")}
        />
        <p id={`${id}-url-error`} className="mt-1.5 text-alert empty:hidden">
          {errors.url?.message}
        </p>
      </div>

      <p role="alert" className="text-alert empty:hidden">
        {errors.root?.message}
      </p>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : project ? "Save changes" : "Add project"}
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
