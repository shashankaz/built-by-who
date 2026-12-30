import { Suspense } from "react";
import type { Metadata } from "next";

import { heading } from "@/components/ui/styles";

import { AddProject } from "@/components/admin/add-project";
import { ProjectList } from "@/components/admin/project-list";

export const metadata: Metadata = {
  title: "Manage work",
};

const subheading = "font-display text-xl font-semibold tracking-tight";

const ManageWorkPage = () => {
  return (
    <>
      <h1 className={heading}>Manage work</h1>
      <div className="mt-10 grid gap-14 border-t border-line pt-8 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <section>
          <h2 className={subheading}>Add a project</h2>
          <div className="mt-5">
            <AddProject />
          </div>
        </section>
        <section>
          <h2 className={subheading}>Your projects</h2>
          <Suspense
            fallback={<p className="py-8 text-lg text-ink-soft">Loading...</p>}
          >
            <ProjectList />
          </Suspense>
        </section>
      </div>
    </>
  );
};

export default ManageWorkPage;
