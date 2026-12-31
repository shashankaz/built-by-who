"use client";

import { useState } from "react";

import { ServiceForm } from "@/components/admin/service-form";

export const AddService = () => {
  const [addedCount, setAddedCount] = useState(0);
  const [lastAdded, setLastAdded] = useState("");

  const handleSaved = (name: string) => {
    setAddedCount((count) => count + 1);
    setLastAdded(name);
  };

  return (
    <div onInput={() => setLastAdded("")}>
      <ServiceForm key={addedCount} onSaved={handleSaved} />
      <p role="status" className="mt-5 wrap-break-word empty:hidden">
        {lastAdded && `${lastAdded} was added.`}
      </p>
    </div>
  );
};
