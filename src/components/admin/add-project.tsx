"use client";

import { useState } from "react";

import { ProjectForm } from "@/components/admin/project-form";

export const AddProject = () => {
  const [addedCount, setAddedCount] = useState(0);
  const [lastAdded, setLastAdded] = useState("");

  const handleSaved = (name: string) => {
    setAddedCount((count) => count + 1);
    setLastAdded(name);
  };

  return (
    <div onInput={() => setLastAdded("")}>
      <ProjectForm key={addedCount} onSaved={handleSaved} />
      <p role="status" className="mt-5 wrap-break-word empty:hidden">
        {lastAdded && `${lastAdded} was added.`}
      </p>
    </div>
  );
};
