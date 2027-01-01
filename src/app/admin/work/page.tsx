import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { heading } from "@/components/ui/styles";

import { AddProject } from "@/components/admin/add-project";
import { ProjectList } from "@/components/admin/project-list";

export const metadata: Metadata = {
  title: "Work",
};

const ManageWorkPage = () => {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className={heading}>Work</h1>
        <Link
          href="/work"
          className="underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
        >
          See the work page
        </Link>
      </div>
      <div className="mt-10 max-w-xl border-t border-line pt-8">
        <h2 className="font-display text-xl">Add a sample</h2>
        <div className="mt-5">
          <AddProject />
        </div>
      </div>
      <section className="mt-14 border-t border-line pt-8">
        <h2 className="font-display text-xl">On the site</h2>
        <Suspense
          fallback={<p className="py-8 text-lg text-ink-soft">Loading...</p>}
        >
          <ProjectList />
        </Suspense>
      </section>
    </>
  );
};

export default ManageWorkPage;
