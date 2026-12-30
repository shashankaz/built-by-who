"use client";

import { useId, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { saveLeadDetails } from "@/app/admin/leads/actions";
import {
  leadDetailsSchema,
  type LeadDetails,
  type SavedLead,
} from "@/schemas/lead";

type LeadFormProps = {
  lead: SavedLead;
  onSaved: () => void;
  onCancel: () => void;
};

type LeadInput = {
  name: Exclude<keyof LeadDetails, "notes">;
  label: string;
  type: "text" | "email" | "tel" | "date";
};

const inputs: LeadInput[] = [
  { name: "name", label: "Name", type: "text" },
  { name: "company", label: "Business", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "value", label: "Worth", type: "text" },
  { name: "followUpOn", label: "Follow up on", type: "date" },
  { name: "source", label: "How they found us", type: "text" },
];

export const LeadForm: React.FC<LeadFormProps> = ({
  lead,
  onSaved,
  onCancel,
}) => {
  const id = useId();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LeadDetails>({
    resolver: zodResolver(leadDetailsSchema),
    defaultValues: lead,
  });

  const [isSaving, startSaving] = useTransition();

  const handleSave = (values: LeadDetails) =>
    startSaving(async () => {
      const { saved } = await saveLeadDetails(lead.id, values).catch(() => ({
        saved: false,
      }));

      if (saved) {
        startSaving(() => onSaved());
      } else {
        setError("root", {
          message:
            "That didn't save. Check your connection and the database, then try again.",
        });
      }
    });

  return (
    <form noValidate onSubmit={handleSubmit(handleSave)} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {inputs.map(({ name, label, type }) => (
          <div key={name}>
            <label htmlFor={`${id}-${name}`} className="font-medium">
              {label}
            </label>
            <input
              {...register(name)}
              id={`${id}-${name}`}
              type={type}
              inputMode={name === "value" ? "numeric" : undefined}
              autoComplete="off"
              aria-invalid={Boolean(errors[name])}
              aria-describedby={`${id}-${name}-error`}
              className={cn(fieldClass, "h-12")}
            />
            <p
              id={`${id}-${name}-error`}
              className="mt-1.5 text-alert empty:hidden"
            >
              {errors[name]?.message}
            </p>
          </div>
        ))}
      </div>

      <div>
        <label htmlFor={`${id}-notes`} className="font-medium">
          Notes
        </label>
        <textarea
          {...register("notes")}
          id={`${id}-notes`}
          rows={5}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={`${id}-notes-error`}
          className={cn(fieldClass, "py-3")}
        />
        <p id={`${id}-notes-error`} className="mt-1.5 text-alert empty:hidden">
          {errors.notes?.message}
        </p>
      </div>

      <p role="alert" className="text-alert empty:hidden">
        {errors.root?.message}
      </p>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save changes"}
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={isSaving}>
          Cancel
        </Button>
      </div>
    </form>
  );
};
