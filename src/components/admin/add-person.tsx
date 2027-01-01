"use client";

import { useState } from "react";

import { PersonForm } from "@/components/admin/person-form";

export const AddPerson = () => {
  const [addedCount, setAddedCount] = useState(0);
  const [lastAdded, setLastAdded] = useState("");

  return (
    <div onInput={() => setLastAdded("")}>
      <PersonForm
        key={addedCount}
        onSaved={(name) => {
          setAddedCount((count) => count + 1);
          setLastAdded(name);
        }}
      />
      <p role="status" className="mt-5 wrap-break-word empty:hidden">
        {lastAdded && `${lastAdded} was added.`}
      </p>
    </div>
  );
};
