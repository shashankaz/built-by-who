import { Suspense } from "react";
import type { Metadata } from "next";

import { heading } from "@/components/ui/styles";

import { AddTool } from "@/components/admin/add-tool";
import { ToolList } from "@/components/admin/tool-list";

export const metadata: Metadata = {
  title: "Manage tools",
};

const subheading = "font-display text-xl font-semibold tracking-tight";

const ManageToolsPage = () => {
  return (
    <>
      <h1 className={heading}>Manage tools</h1>
      <div className="mt-10 grid gap-14 border-t border-line pt-8 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <section>
          <h2 className={subheading}>Add a tool</h2>
          <div className="mt-5">
            <AddTool />
          </div>
        </section>
        <section>
          <h2 className={subheading}>Your tools</h2>
          <Suspense
            fallback={<p className="py-8 text-lg text-ink-soft">Loading...</p>}
          >
            <ToolList />
          </Suspense>
        </section>
      </div>
    </>
  );
};

export default ManageToolsPage;
