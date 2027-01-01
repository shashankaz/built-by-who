"use client";

import { useId, useState, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { saveSettings } from "@/app/admin/contact/actions";
import { settingsSchema, type SettingsValues } from "@/schemas/contact";

type SettingsFormProps = { settings: SettingsValues };

export const SettingsForm: React.FC<SettingsFormProps> = ({ settings }) => {
  const id = useId();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: settings,
  });
  const [isSaving, startSaving] = useTransition();
  const [saved, setSaved] = useState("");

  const handleSave = (values: SettingsValues) =>
    startSaving(async () => {
      const result = await saveSettings(values).catch(() => ({ saved: false }));

      if (result.saved) setSaved("Saved.");
      else setError("root", { message: "That didn’t save. Please try again." });
    });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(handleSave)}
      className="grid max-w-xl gap-5"
    >
      <div>
        <label htmlFor={`${id}-email`} className="font-medium">
          Public email
        </label>
        <input
          {...register("email")}
          id={`${id}-email`}
          type="email"
          className={cn(fieldClass, "h-12")}
        />
        <p className="mt-1.5 text-alert empty:hidden">
          {errors.email?.message}
        </p>
      </div>
      <div>
        <label htmlFor={`${id}-whatsapp`} className="font-medium">
          WhatsApp
        </label>
        <input
          {...register("whatsapp")}
          id={`${id}-whatsapp`}
          type="text"
          className={cn(fieldClass, "h-12")}
        />
        <p className="mt-1.5 text-ink-soft">
          With country code, like +91 98765 43210.
        </p>
        <p className="mt-1.5 text-alert empty:hidden">
          {errors.whatsapp?.message}
        </p>
      </div>
      <p role="alert" className="text-alert empty:hidden">
        {errors.root?.message}
      </p>
      <p role="status" className="text-ink-soft empty:hidden">
        {saved}
      </p>
      <div>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save contact details"}
        </Button>
      </div>
    </form>
  );
};
