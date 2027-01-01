"use client";

import { useId, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { saveFaq } from "@/app/admin/questions/actions";
import {
  faqSchema,
  type FaqInput,
  type FaqValues,
  type SavedFaq,
} from "@/schemas/faq";

type FaqFormProps = {
  faq?: SavedFaq;
  onSaved: (question: string) => void;
  onCancel?: () => void;
};

const emptyFaq: FaqInput = { question: "", answer: "", sortOrder: 0 };

export const FaqForm: React.FC<FaqFormProps> = ({ faq, onSaved, onCancel }) => {
  const id = useId();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FaqInput, unknown, FaqValues>({
    resolver: zodResolver(faqSchema),
    defaultValues: faq ?? emptyFaq,
  });
  const [isSaving, startSaving] = useTransition();

  const handleSave = (values: FaqValues) =>
    startSaving(async () => {
      const { saved } = await saveFaq(values, faq?.id).catch(() => ({
        saved: false,
      }));

      if (saved) startSaving(() => onSaved(values.question));
      else setError("root", { message: "That didn’t save. Please try again." });
    });

  return (
    <form noValidate onSubmit={handleSubmit(handleSave)} className="grid gap-5">
      <div>
        <label htmlFor={`${id}-question`} className="font-medium">
          Question
        </label>
        <input
          {...register("question")}
          id={`${id}-question`}
          type="text"
          required
          aria-invalid={Boolean(errors.question)}
          className={cn(fieldClass, "h-12")}
        />
        <p className="mt-1.5 text-alert empty:hidden">
          {errors.question?.message}
        </p>
      </div>
      <div>
        <label htmlFor={`${id}-answer`} className="font-medium">
          Answer
        </label>
        <textarea
          {...register("answer")}
          id={`${id}-answer`}
          rows={5}
          required
          aria-invalid={Boolean(errors.answer)}
          className={cn(fieldClass, "py-3")}
        />
        <p className="mt-1.5 text-alert empty:hidden">
          {errors.answer?.message}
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
          className={cn(fieldClass, "h-12")}
        />
        <p className="mt-1.5 text-alert empty:hidden">
          {errors.sortOrder?.message}
        </p>
      </div>
      <p role="alert" className="text-alert empty:hidden">
        {errors.root?.message}
      </p>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : faq ? "Save changes" : "Add question"}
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
