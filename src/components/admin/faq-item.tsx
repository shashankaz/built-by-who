"use client";

import { FaqForm } from "@/components/admin/faq-form";
import { SavedItem } from "@/components/admin/saved-item";

import { deleteFaq } from "@/app/admin/questions/actions";
import type { SavedFaq } from "@/schemas/faq";

type FaqItemProps = { faq: SavedFaq };

export const FaqItem: React.FC<FaqItemProps> = ({ faq }) => {
  return (
    <SavedItem
      item={{ name: faq.question, summary: faq.answer }}
      noun="question"
      onDelete={() => deleteFaq(faq.id)}
      renderForm={(onClose) => (
        <FaqForm faq={faq} onSaved={onClose} onCancel={onClose} />
      )}
    />
  );
};
