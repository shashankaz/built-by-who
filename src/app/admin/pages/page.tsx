import { Suspense } from "react";
import type { Metadata } from "next";

import { heading } from "@/components/ui/styles";

import { CopyForm } from "@/components/admin/copy-form";

import { copyDefaults } from "@/content/pages";
import { getCopy } from "@/lib/content";

export const metadata: Metadata = {
  title: "Edit page text",
};

const PageCopyEditor = async () => {
  const copy = await getCopy();

  return <CopyForm copy={{ ...copyDefaults, ...copy }} />;
};

const PagesAdminPage = () => {
  return (
    <>
      <h1 className={heading}>Edit page text</h1>
      <p className="mt-4 max-w-[52ch] text-lg text-ink-soft">
        Titles, intros and short lines. The five service write-ups, shop
        examples and enquiry questions stay in the code.
      </p>
      <div className="mt-10 border-t border-line pt-8">
        <Suspense
          fallback={<p className="py-8 text-lg text-ink-soft">Loading...</p>}
        >
          <PageCopyEditor />
        </Suspense>
      </div>
    </>
  );
};

export default PagesAdminPage;
