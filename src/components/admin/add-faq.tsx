"use client";

import { useState } from "react";

import { FaqForm } from "@/components/admin/faq-form";

export const AddFaq = () => {
  const [addedCount, setAddedCount] = useState(0);
  const [lastAdded, setLastAdded] = useState("");

  return (
    <div onInput={() => setLastAdded("")}>
      <FaqForm
        key={addedCount}
        onSaved={(question) => {
          setAddedCount((count) => count + 1);
          setLastAdded(question);
        }}
      />
      <p role="status" className="mt-5 wrap-break-word empty:hidden">
        {lastAdded && "The question was added."}
      </p>
    </div>
  );
};
