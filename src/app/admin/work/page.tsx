import { Suspense } from "react";
import type { Metadata } from "next";

import { heading } from "@/components/ui/styles";

import { AddProject } from "@/components/admin/add-project";
import { ConceptLinks } from "@/components/admin/concept-links";
import { ProjectList } from "@/components/admin/project-list";

export const metadata: Metadata = {
  title: "Manage work",
};

const subheading = "font-display text-xl";

const ManageWorkPage = () => {
  return (
    <>
      <h1 className={heading}>Manage work</h1>
      <div className="mt-10 border-t border-line pt-8">
        <h2 className={subheading}>Concept site addresses</h2>
        <p className="mt-1.5 mb-5 text-lg text-ink-soft">
          The five street shops stay as they are. Fill in a live address and
          “Open the site” appears on that concept page.
        </p>
        <Suspense
          fallback={<p className="py-8 text-lg text-ink-soft">Loading...</p>}
        >
          <ConceptLinks />
        </Suspense>
      </div>
      <div className="mt-14 grid gap-14 border-t border-line pt-8 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <section>
          <h2 className={subheading}>Add a project</h2>
          <div className="mt-5">
            <AddProject />
          </div>
        </section>
        <div className="grid gap-14">
          <section>
            <h2 className={subheading}>Samples</h2>
            <Suspense
              fallback={
                <p className="py-8 text-lg text-ink-soft">Loading...</p>
              }
            >
              <ProjectList kind="SAMPLE" />
            </Suspense>
          </section>
          <section>
            <h2 className={subheading}>Client work</h2>
            <Suspense
              fallback={
                <p className="py-8 text-lg text-ink-soft">Loading...</p>
              }
            >
              <ProjectList kind="CLIENT" />
            </Suspense>
          </section>
        </div>
      </div>
    </>
  );
};

export default ManageWorkPage;
