"use client";

import { useId, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { MediaPreview } from "@/components/admin/media-preview";

import { saveProject } from "@/app/admin/work/actions";
import {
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
  line: "",
  image: "",
  video: "",
  url: "",
  published: true,
};

const mediaHint =
  "An https:// address, or a file in the public folder, like /work/inkora/poster.webp.";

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
    control,
    formState: { errors },
  } = useForm<ProjectInput, unknown, ProjectValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: project ?? emptyProject,
  });

  const name = useWatch({ control, name: "name" });
  const image = useWatch({ control, name: "image" });
  const video = useWatch({ control, name: "video" });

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
        <label htmlFor={`${id}-line`} className="font-medium">
          Short line
        </label>
        <input
          {...register("line")}
          id={`${id}-line`}
          type="text"
          required
          aria-invalid={Boolean(errors.line)}
          aria-describedby={`${id}-line-hint ${id}-line-error`}
          className={cn(fieldClass, "h-12")}
        />
        <p id={`${id}-line-hint`} className="mt-1.5 text-ink-soft">
          Shown under the name on the work page.
        </p>
        <p id={`${id}-line-error`} className="mt-1.5 text-alert empty:hidden">
          {errors.line?.message}
        </p>
      </div>

      <div>
        <label htmlFor={`${id}-image`} className="font-medium">
          Poster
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
          {mediaHint}
        </p>
        <p id={`${id}-image-error`} className="mt-1.5 text-alert empty:hidden">
          {errors.image?.message}
        </p>
      </div>

      <div>
        <label htmlFor={`${id}-video`} className="font-medium">
          Video (optional)
        </label>
        <input
          {...register("video")}
          id={`${id}-video`}
          type="text"
          aria-invalid={Boolean(errors.video)}
          aria-describedby={`${id}-video-hint ${id}-video-error`}
          className={cn(fieldClass, "h-12")}
        />
        <p id={`${id}-video-hint`} className="mt-1.5 text-ink-soft">
          Leave this empty until a clip exists. The case study then shows the
          poster instead of a player.
        </p>
        <p id={`${id}-video-error`} className="mt-1.5 text-alert empty:hidden">
          {errors.video?.message}
        </p>
      </div>

      <MediaPreview
        image={image}
        video={video}
        alt={
          (name ?? "").trim()
            ? `Poster for ${(name ?? "").trim()}`
            : "Poster preview"
        }
      />

      <div>
        <label htmlFor={`${id}-url`} className="font-medium">
          Live site (optional)
        </label>
        <input
          {...register("url")}
          id={`${id}-url`}
          type="text"
          aria-invalid={Boolean(errors.url)}
          aria-describedby={`${id}-url-hint ${id}-url-error`}
          className={cn(fieldClass, "h-12")}
        />
        <p id={`${id}-url-hint`} className="mt-1.5 text-ink-soft">
          The “Open the site” button appears once this is filled in.
        </p>
        <p id={`${id}-url-error`} className="mt-1.5 text-alert empty:hidden">
          {errors.url?.message}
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
          {isSaving ? "Saving..." : project ? "Save changes" : "Add sample"}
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
