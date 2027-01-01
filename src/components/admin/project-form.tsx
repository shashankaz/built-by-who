"use client";

import { useId, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { saveProject } from "@/app/admin/work/actions";
import {
  projectKinds,
  projectSchema,
  type ProjectInput,
  type ProjectValues,
  type SavedProject,
} from "@/schemas/project";

type ProjectFormProps = {
  project?: SavedProject;
  onSaved: (name: string) => void;
  onCancel?: () => void;
};

const emptyProject: ProjectInput = {
  name: "",
  summary: "",
  image: "",
  imageTwo: "",
  url: "",
  kind: "SAMPLE",
  published: true,
  sortOrder: 0,
};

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
  } = useForm<ProjectInput, unknown, ProjectValues>({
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
          message: "That didn’t save. Please try again.",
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
          One or two sentences on what it is and who it’s for.
        </p>
        <p
          id={`${id}-summary-error`}
          className="mt-1.5 text-alert empty:hidden"
        >
          {errors.summary?.message}
        </p>
      </div>

      <div>
        <label htmlFor={`${id}-kind`} className="font-medium">
          Kind
        </label>
        <select
          {...register("kind")}
          id={`${id}-kind`}
          className={cn(fieldClass, "h-12")}
        >
          {projectKinds.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-ink-soft">
          Samples always say they are ours, not a client.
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
        <label htmlFor={`${id}-image-two`} className="font-medium">
          Second screenshot (optional)
        </label>
        <input
          {...register("imageTwo")}
          id={`${id}-image-two`}
          type="text"
          aria-invalid={Boolean(errors.imageTwo)}
          aria-describedby={`${id}-image-two-error`}
          className={cn(fieldClass, "h-12")}
        />
        <p
          id={`${id}-image-two-error`}
          className="mt-1.5 text-alert empty:hidden"
        >
          {errors.imageTwo?.message}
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

      <div>
        <label htmlFor={`${id}-order`} className="font-medium">
          Order
        </label>
        <input
          {...register("sortOrder")}
          id={`${id}-order`}
          type="number"
          min={0}
          max={999}
          aria-invalid={Boolean(errors.sortOrder)}
          aria-describedby={`${id}-order-hint ${id}-order-error`}
          className={cn(fieldClass, "h-12")}
        />
        <p id={`${id}-order-hint`} className="mt-1.5 text-ink-soft">
          Smaller numbers show first.
        </p>
        <p id={`${id}-order-error`} className="mt-1.5 text-alert empty:hidden">
          {errors.sortOrder?.message}
        </p>
      </div>

      <label className="flex items-center gap-3 font-medium">
        <input {...register("published")} type="checkbox" className="size-5" />
        Show on the work page
      </label>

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
