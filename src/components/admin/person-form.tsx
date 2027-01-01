"use client";

import { useId, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { savePerson } from "@/app/admin/contact/actions";
import {
  personSchema,
  type PersonInput,
  type PersonValues,
  type SavedPerson,
} from "@/schemas/person";

type PersonFormProps = {
  person?: SavedPerson;
  onSaved: (name: string) => void;
  onCancel?: () => void;
};

const emptyPerson: PersonInput = {
  name: "",
  role: "",
  line: "",
  sortOrder: 0,
};

export const PersonForm: React.FC<PersonFormProps> = ({
  person,
  onSaved,
  onCancel,
}) => {
  const id = useId();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<PersonInput, unknown, PersonValues>({
    resolver: zodResolver(personSchema),
    defaultValues: person ?? emptyPerson,
  });
  const [isSaving, startSaving] = useTransition();

  const handleSave = (values: PersonValues) =>
    startSaving(async () => {
      const { saved } = await savePerson(values, person?.id).catch(() => ({
        saved: false,
      }));

      if (saved) startSaving(() => onSaved(values.name));
      else setError("root", { message: "That didn’t save. Please try again." });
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
          className={cn(fieldClass, "h-12")}
        />
        <p className="mt-1.5 text-alert empty:hidden">{errors.name?.message}</p>
      </div>
      <div>
        <label htmlFor={`${id}-role`} className="font-medium">
          Role
        </label>
        <input
          {...register("role")}
          id={`${id}-role`}
          type="text"
          required
          className={cn(fieldClass, "h-12")}
        />
        <p className="mt-1.5 text-alert empty:hidden">{errors.role?.message}</p>
      </div>
      <div>
        <label htmlFor={`${id}-line`} className="font-medium">
          One line
        </label>
        <input
          {...register("line")}
          id={`${id}-line`}
          type="text"
          required
          className={cn(fieldClass, "h-12")}
        />
        <p className="mt-1.5 text-alert empty:hidden">{errors.line?.message}</p>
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
          className={cn(fieldClass, "h-12")}
        />
      </div>
      <p role="alert" className="text-alert empty:hidden">
        {errors.root?.message}
      </p>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : person ? "Save changes" : "Add person"}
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
