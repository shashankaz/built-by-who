import { Suspense } from "react";
import type { Metadata } from "next";

import { heading } from "@/components/ui/styles";

import { AddFaq } from "@/components/admin/add-faq";
import { FaqList } from "@/components/admin/faq-list";

export const metadata: Metadata = {
  title: "Manage questions",
};

const subheading = "font-display text-xl";

const ManageQuestionsPage = () => {
  return (
    <>
      <h1 className={heading}>Manage questions</h1>
      <div className="mt-10 grid gap-14 border-t border-line pt-8 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <section>
          <h2 className={subheading}>Add a question</h2>
          <div className="mt-5">
            <AddFaq />
          </div>
        </section>
        <section>
          <h2 className={subheading}>Questions on the site</h2>
          <Suspense
            fallback={<p className="py-8 text-lg text-ink-soft">Loading...</p>}
          >
            <FaqList />
          </Suspense>
        </section>
      </div>
    </>
  );
};

export default ManageQuestionsPage;
