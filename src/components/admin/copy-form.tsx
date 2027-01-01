"use client";

import { useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { saveCopy } from "@/app/admin/pages/actions";
import { copyFields } from "@/content/pages";
import { copySchema, type CopyValues } from "@/schemas/copy";

type CopyFormProps = { copy: CopyValues };

export const CopyForm: React.FC<CopyFormProps> = ({ copy }) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<CopyValues>({
    resolver: zodResolver(copySchema),
    defaultValues: copy,
  });
  const [isSaving, startSaving] = useTransition();

  const groups = [...new Set(copyFields.map(({ group }) => group))];

  const handleSave = (values: CopyValues) =>
    startSaving(async () => {
      const { saved } = await saveCopy(values).catch(() => ({ saved: false }));

      if (!saved) {
        setError("root", { message: "That didn’t save. Please try again." });
      }
    });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(handleSave)}
      className="grid max-w-2xl gap-12"
    >
      {groups.map((group) => (
        <section key={group}>
          <h2 className="font-display text-xl">{group}</h2>
          <div className="mt-5 grid gap-5">
            {copyFields
              .filter((field) => field.group === group)
              .map((field) => (
                <div key={field.key}>
                  <label htmlFor={field.key} className="font-medium">
                    {field.label}
                  </label>
                  <textarea
                    {...register(field.key)}
                    id={field.key}
                    rows={
                      field.label.includes("intro") ||
                      field.label.includes("line")
                        ? 3
                        : 2
                    }
                    className={cn(fieldClass, "py-3")}
                  />
                  <p className="mt-1.5 text-alert empty:hidden">
                    {errors[field.key]?.message}
                  </p>
                </div>
              ))}
          </div>
        </section>
      ))}
      <p role="alert" className="text-alert empty:hidden">
        {errors.root?.message}
      </p>
      <div>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save page text"}
        </Button>
      </div>
    </form>
  );
};
