import { FaqItem } from "@/components/admin/faq-item";

import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

export const FaqList = async () => {
  await requireSession();
  const faqs = await prisma.faq.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  if (faqs.length === 0) {
    return (
      <p className="py-8 text-lg text-ink-soft">
        Nothing here yet. Add the first question with the form.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line">
      {faqs.map((faq) => (
        <FaqItem
          key={faq.id}
          faq={{
            id: faq.id,
            question: faq.question,
            answer: faq.answer,
            sortOrder: faq.sortOrder,
          }}
        />
      ))}
    </ul>
  );
};
