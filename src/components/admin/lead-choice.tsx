"use client";

import { useId, useOptimistic, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";

type LeadChoiceProps = {
  label: string;
  options: { value: string; label: string }[];
  value: string | null;
  onChoose: (value: string) => Promise<{ saved: boolean }>;
};

export const LeadChoice: React.FC<LeadChoiceProps> = ({
  label,
  options,
  value,
  onChoose,
}) => {
  const id = useId();

  const [chosen, setChosen] = useOptimistic(value);
  const [hasFailed, setHasFailed] = useState(false);
  const [, startSaving] = useTransition();

  const handleChoose = (nextValue: string) =>
    startSaving(async () => {
      setChosen(nextValue);
      const { saved } = await onChoose(nextValue).catch(() => ({
        saved: false,
      }));
      startSaving(() => setHasFailed(!saved));
    });

  return (
    <div role="group" aria-labelledby={id}>
      <p id={id} className="font-medium">
        {label}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <Button
            key={option.value}
            size="small"
            variant={option.value === chosen ? "primary" : "secondary"}
            aria-pressed={option.value === chosen}
            onClick={() => handleChoose(option.value)}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <p role="alert" className="mt-2 text-alert empty:hidden">
        {hasFailed &&
          "That didn't save. Check the database is running, then try again."}
      </p>
    </div>
  );
};
