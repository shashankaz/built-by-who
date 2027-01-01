"use client";

import { useId, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { saveService } from "@/app/admin/services/actions";
import {
  serviceSchema,
  type SavedService,
  type ServiceValues,
} from "@/schemas/service";

type ServiceFormProps = {
  service?: SavedService;
  onSaved: (name: string) => void;
  onCancel?: () => void;
};

const emptyService: ServiceValues = { name: "", summary: "" };

export const ServiceForm: React.FC<ServiceFormProps> = ({
  service,
  onSaved,
  onCancel,
}) => {
  const id = useId();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ServiceValues>({
    resolver: zodResolver(serviceSchema),
    defaultValues: service ?? emptyService,
  });

  const [isSaving, startSaving] = useTransition();

  const handleSave = (values: ServiceValues) =>
    startSaving(async () => {
      const { saved } = await saveService(values, service?.id).catch(() => ({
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
          aria-describedby={`${id}-name-hint ${id}-name-error`}
          className={cn(fieldClass, "h-12")}
        />
        <p id={`${id}-name-hint`} className="mt-1.5 text-ink-soft">
          Keep it short, like Custom n8n workflows.
        </p>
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
          One or two sentences on what the client gets.
        </p>
        <p
          id={`${id}-summary-error`}
          className="mt-1.5 text-alert empty:hidden"
        >
          {errors.summary?.message}
        </p>
      </div>

      <p role="alert" className="text-alert empty:hidden">
        {errors.root?.message}
      </p>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : service ? "Save changes" : "Add service"}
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
